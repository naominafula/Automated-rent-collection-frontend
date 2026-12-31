
import { LogOut, Bell, UserCircle } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between border-b bg-white px-5 py-4">
      <div>
        <h2 className="font-semibold text-slate-800">
          Property Management
        </h2>
        <p className="text-xs text-slate-500">
          Rent Collection System
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-slate-500" />
        <UserCircle size={25} className="text-slate-500" />

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </header>
  );
}
