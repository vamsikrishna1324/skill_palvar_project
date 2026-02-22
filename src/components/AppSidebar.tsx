import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Package,
  Settings,
  UtensilsCrossed,
  Apple,
  RefreshCw,
  ClipboardList,
  BarChart3,
  Sparkles,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/residents", label: "Residents", icon: Users },
  { to: "/meal-planner", label: "Meal Planner", icon: CalendarDays },
  { to: "/ai-meals", label: "AI Generation", icon: Sparkles },
  { to: "/food-items", label: "Food Items", icon: Apple },
  { to: "/cycle-menus", label: "Cycle Menus", icon: RefreshCw },
  { to: "/service-log", label: "Service Log", icon: ClipboardList },
  { to: "/inventory", label: "Inventory", icon: Package },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary">
          <UtensilsCrossed className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <h1 className="font-heading text-lg text-sidebar-foreground">MealTrack</h1>
          <p className="text-xs text-sidebar-foreground/50">Care Facility</p>
        </div>
      </div>

      <nav className="mt-2 flex-1 space-y-0.5 overflow-y-auto px-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold text-sidebar-primary">
            KM
          </div>
          <div>
            <p className="text-sm font-medium text-sidebar-foreground">Kitchen Manager</p>
            <p className="text-xs text-sidebar-foreground/50">admin@facility.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
