import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingBag,
  ChartNoAxesCombined,
  FileText,
  Settings,
  LogOut,
  X,
  Sparkles,
} from "lucide-react";
import { useAuth, initialsOf } from "../../context/AuthContext";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Users", path: "/users", icon: Users, adminOnly: true },
  { name: "Products", path: "/products", icon: Package },
  { name: "Orders", path: "/orders", icon: ShoppingBag },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Reports", path: "/reports", icon: FileText },
  { name: "Settings", path: "/settings", icon: Settings },
];

/**
 * open      -> mobile drawer state
 * collapsed -> desktop icon-only mode (lg and up)
 */
const Sidebar = ({ open, onClose, collapsed = false }) => {
  const { user, logout } = useAuth();
  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/50 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 max-w-[85vw] flex-col overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#161c4a] to-[#0f1535] p-3 text-white transition-all duration-200 lg:sticky lg:top-0 lg:z-auto lg:max-w-none lg:shrink-0 lg:translate-x-0 ${
          collapsed ? "lg:w-[68px]" : "lg:w-60"
        } ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div
          className={`mb-6 flex h-11 items-center justify-between px-2 ${
            collapsed ? "lg:justify-center lg:px-0" : ""
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-fuchsia-500 shadow-lg shadow-accent/40">
              <Sparkles size={17} />
            </div>
            <span className={`text-base font-bold tracking-tight ${hideWhenCollapsed}`}>
              Nexus <span className="font-medium text-violet-300">Admin</span>
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems
            .filter((item) => !item.adminOnly || user?.role === "Admin")
            .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                title={collapsed ? item.name : undefined}
                className={({ isActive }) =>
                  `flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${
                    collapsed ? "lg:justify-center lg:px-0" : ""
                  } ${
                    isActive
                      ? "bg-gradient-to-r from-accent to-violet-500 text-white shadow-lg shadow-accent/40"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} className="shrink-0" />
                <span className={hideWhenCollapsed}>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Account */}
        <div className="border-t border-white/10 pt-3">
          <div className={`mb-1 flex items-center gap-2.5 rounded-xl bg-white/5 px-2.5 py-2.5 ${hideWhenCollapsed}`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-bold text-white">
              {initialsOf(user?.name)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.name}</p>
              <p className="truncate text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            title={collapsed ? "Log out" : undefined}
            className={`mt-1 flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-300 transition hover:bg-rose-500/15 hover:text-rose-300 ${
              collapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <LogOut size={19} className="shrink-0" />
            <span className={hideWhenCollapsed}>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
