
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Building2, House, Users,
  FileText, CreditCard, Droplets, Settings,
  Wallet, BarChart3
} from "lucide-react";

const links = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Properties", path: "/properties", icon: Building2 },
  { name: "Houses", path: "/houses", icon: House },
  { name: "Tenants", path: "/tenants", icon: Users },
  { name: "Invoices", path: "/invoices", icon: FileText },
  { name: "Payments", path: "/payments", icon: CreditCard },
  { name: "Utilities", path: "/utilities", icon: Droplets },
  { name: "M-Pesa Settings", path: "/mpesa-settings", icon: Wallet },
  { name: "Reports", path: "/reports", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="bg-slate-900 p-5 text-white md:min-h-screen md:w-64">
      <h1 className="mb-8 text-xl font-bold">
        Rent<span className="text-emerald-400">Manager</span>
      </h1>

      <nav className="flex gap-2 overflow-x-auto md:flex-col">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                isActive
                  ? "bg-emerald-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
