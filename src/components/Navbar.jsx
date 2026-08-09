import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { FiLogOut, FiUser } from "react-icons/fi";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-black/70 backdrop-blur-xl shadow-lg">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

        {/* Left */}
        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center font-bold text-xl shadow-md">
            ZKR
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-wide text-white">
              Workfloor
            </h1>

            <p className="text-[11px] uppercase tracking-[3px] text-zinc-400">
              {user?.role === "admin"
                ? "Admin Console"
                : "Employee Desk"}
            </p>
          </div>

        </div>

        {/* Right */}
        <div className="flex items-center gap-4">

          <div className="hidden md:flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2">

            <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center">
              <FiUser className="text-white text-lg" />
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                {user?.name}
              </p>

              <p className="text-xs text-zinc-400">
                {user?.title}
              </p>
            </div>

          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:bg-zinc-200 hover:scale-105 active:scale-95"
          >
            <FiLogOut />
            Logout
          </button>

        </div>

      </div>
    </header>
  );
}