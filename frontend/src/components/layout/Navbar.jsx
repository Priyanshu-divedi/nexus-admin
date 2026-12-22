import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  Bell,
  Menu,
  PanelLeft,
  Settings,
  LogOut,
  UserRound,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth, initialsOf } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import GlobalSearch from "./GlobalSearch";

const pageTitles = {
  "/": "Dashboard",
  "/users": "Users",
  "/products": "Products",
  "/orders": "Orders",
  "/analytics": "Analytics",
  "/reports": "Reports",
  "/settings": "Settings",
};

const notifications = [
  { id: 1, text: "New order #ORD-1042 received", time: "2 min ago", unread: true },
  { id: 2, text: "Smart Watch stock is running low", time: "1 hr ago", unread: true },
  { id: 3, text: "Monthly revenue report is ready", time: "Yesterday", unread: false },
];

const iconBtn =
  "flex h-9 w-9 items-center justify-center rounded-lg text-mute transition hover:bg-canvas hover:text-ink";

const Navbar = ({ onMenuClick, onToggleSidebar }) => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const title = pageTitles[pathname] ?? "Dashboard";

  const [menu, setMenu] = useState(null); // "bell" | "profile" | null
  const [searchOpen, setSearchOpen] = useState(false);
  const [items, setItems] = useState(notifications);
  const groupRef = useRef(null);

  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    const onClick = (e) => {
      if (groupRef.current && !groupRef.current.contains(e.target)) setMenu(null);
    };
    const onKey = (e) => e.key === "Escape" && setMenu(null);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  const toggle = (name) => setMenu((m) => (m === name ? null : name));

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-surface/90 px-3 backdrop-blur sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-1.5">
          <button onClick={onMenuClick} aria-label="Open menu" className={`${iconBtn} lg:hidden`}>
            <Menu size={20} />
          </button>
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            className={`${iconBtn} hidden lg:flex`}
          >
            <PanelLeft size={18} />
          </button>
          <span className="mx-1 hidden h-4 w-px bg-line lg:block" />
          <h2 className="truncate text-sm font-semibold text-ink">{title}</h2>
        </div>

        <div ref={groupRef} className="flex items-center gap-1">
          {/* Desktop search */}
          <div className="mr-2 hidden w-56 lg:block xl:w-72">
            <GlobalSearch
              showHint
              placeholder="Search"
              inputClass="h-9 w-full rounded-lg border border-line bg-canvas pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-faint focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/10 xl:pr-14"
            />
          </div>

          {/* Mobile / tablet search toggle */}
          <button
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Search"
            className={`${iconBtn} lg:hidden`}
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          {/* Light / dark switch */}
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className={iconBtn}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications */}
          <div className="sm:relative">
            <button
              onClick={() => toggle("bell")}
              aria-label="Notifications"
              aria-expanded={menu === "bell"}
              className={`${iconBtn} relative`}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent ring-2 ring-surface" />
              )}
            </button>

            {menu === "bell" && (
              <div className="absolute inset-x-3 top-full mt-2 overflow-hidden rounded-xl border border-line bg-surface shadow-xl sm:inset-x-auto sm:right-0 sm:w-80">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <p className="text-sm font-medium text-ink">Notifications</p>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-xs font-medium text-accent hover:underline"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                  {items.map((n) => (
                    <li key={n.id} className="flex gap-3 px-4 py-3 hover:bg-canvas">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          n.unread ? "bg-accent" : "bg-transparent"
                        }`}
                      />
                      <div>
                        <p className="text-sm text-ink">{n.text}</p>
                        <p className="text-xs text-mute">{n.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => toggle("profile")}
              aria-label="Account menu"
              aria-expanded={menu === "profile"}
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-bold text-white shadow-md transition hover:brightness-110"
            >
              {initialsOf(user?.name)}
            </button>

            {menu === "profile" && (
              <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-xl">
                <div className="border-b border-line px-4 py-3">
                  <p className="text-sm font-medium text-ink">{user?.name}</p>
                  <p className="truncate text-xs text-mute">{user?.email}</p>
                </div>
                <Link
                  to="/settings"
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink hover:bg-canvas"
                >
                  <UserRound size={16} className="text-mute" /> Profile
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink hover:bg-canvas"
                >
                  <Settings size={16} className="text-mute" /> Settings
                </Link>
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-rose-700 hover:bg-rose-50"
                >
                  <LogOut size={16} /> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="sticky top-14 z-20 border-b border-line bg-surface px-3 py-3 sm:px-6 lg:hidden">
          <GlobalSearch
            autoFocus
            onDone={() => setSearchOpen(false)}
            inputClass="h-10 w-full rounded-lg border border-line bg-canvas pl-9 pr-3 text-sm text-ink outline-none focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/10"
          />
        </div>
      )}
    </>
  );
};

export default Navbar;
