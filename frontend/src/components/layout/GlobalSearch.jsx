import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, LayoutDashboard, Users, Package, ShoppingBag, CornerDownLeft } from "lucide-react";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const pages = [
  { label: "Dashboard", to: "/" },
  { label: "Users", to: "/users" },
  { label: "Products", to: "/products" },
  { label: "Orders", to: "/orders" },
  { label: "Analytics", to: "/analytics" },
  { label: "Reports", to: "/reports" },
  { label: "Settings", to: "/settings" },
];

const groupIcons = { Pages: LayoutDashboard, Users, Products: Package, Orders: ShoppingBag };
const MAX_PER_GROUP = 4;

const buildResults = (query, data) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const has = (...parts) => parts.join(" ").toLowerCase().includes(q);
  const to = (path, text) => `${path}?q=${encodeURIComponent(text)}`;

  const groups = [
    {
      name: "Pages",
      items: pages.filter((p) => has(p.label)).map((p) => ({ key: `p${p.to}`, title: p.label, sub: "Go to page", to: p.to })),
    },
    {
      name: "Users",
      items: data.users
        .filter((u) => has(u.name, u.email))
        .map((u) => ({ key: `u${u.id}`, title: u.name, sub: u.email, to: to("/users", u.name) })),
    },
    {
      name: "Products",
      items: data.products
        .filter((p) => has(p.name, p.category))
        .map((p) => ({ key: `r${p.id}`, title: p.name, sub: p.category, to: to("/products", p.name) })),
    },
    {
      name: "Orders",
      items: data.orders
        .filter((o) => has(o.id, o.customer))
        .map((o) => ({ key: `o${o.id}`, title: o.id, sub: `${o.customer}, ${o.status}`, to: to("/orders", o.id) })),
    },
  ];

  return groups
    .filter((g) => g.items.length)
    .map((g) => ({ ...g, items: g.items.slice(0, MAX_PER_GROUP) }));
};

const GlobalSearch = ({ autoFocus = false, onDone, inputClass, showHint = false, placeholder = "Search users, products, orders" }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const { user } = useAuth();
  const [data, setData] = useState({ users: [], products: [], orders: [] });
  const lastLoad = useRef(0);

  // Fetch fresh data when the search opens (at most once every 30 seconds)
  useEffect(() => {
    if (!open || Date.now() - lastLoad.current < 30000) return;
    lastLoad.current = Date.now();

    const isAdmin = user?.role === "Admin"; // only admins may list users
    Promise.allSettled([
      isAdmin ? api.get("/api/users") : Promise.resolve({ users: [] }),
      api.get("/api/products"),
      api.get("/api/orders"),
    ]).then(([u, p, o]) =>
      setData({
        users: u.status === "fulfilled" ? u.value.users : [],
        products: p.status === "fulfilled" ? p.value.products : [],
        orders: o.status === "fulfilled" ? o.value.orders : [],
      })
    );
  }, [open, user]);

  const groups = useMemo(() => buildResults(query, data), [query, data]);
  const flat = groups.flatMap((g) => g.items);

  useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const choose = (item) => {
    navigate(item.to);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
    onDone?.();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    } else if (e.key === "ArrowDown" && flat.length) {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a + 1) % flat.length);
    } else if (e.key === "ArrowUp" && flat.length) {
      e.preventDefault();
      setActive((a) => (a - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter" && flat[active]) {
      e.preventDefault();
      choose(flat[active]);
    }
  };

  const showPanel = open && query.trim().length > 0;
  let index = -1;

  return (
    <div ref={wrapRef} className="relative w-full">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
      <input
        ref={inputRef}
        autoFocus={autoFocus}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        aria-label="Search"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls="global-search-results"
        className={inputClass}
      />
      {showHint && !query && (
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] font-medium text-faint xl:block">
          Ctrl K
        </kbd>
      )}

      {showPanel && (
        <div
          id="global-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-xl border border-line bg-surface py-1 shadow-xl lg:min-w-[22rem]"
        >
          {groups.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-mute">
              Nothing found for “{query.trim()}”. Try a name, email or order number.
            </p>
          ) : (
            groups.map((g) => {
              const Icon = groupIcons[g.name];
              return (
                <div key={g.name} className="py-1">
                  <p className="px-4 pb-1 pt-2 text-xs font-medium text-faint">{g.name}</p>
                  {g.items.map((item) => {
                    index += 1;
                    const selected = index === active;
                    const i = index;
                    return (
                      <button
                        key={item.key}
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => choose(item)}
                        className={`flex w-full items-center gap-3 px-4 py-2 text-left ${selected ? "bg-accent/10" : ""}`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-accent">
                          <Icon size={16} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-ink">{item.title}</span>
                          <span className="block truncate text-xs text-mute">{item.sub}</span>
                        </span>
                        {selected && <CornerDownLeft size={14} className="shrink-0 text-faint" />}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
