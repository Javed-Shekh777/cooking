import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiHome,
  FiBookOpen,
  FiInbox,
  FiActivity,
  FiUsers,
  FiExternalLink,
  FiLogOut,
  FiX,
} from "react-icons/fi";
import { PiChefHatFill } from "react-icons/pi";
import { logoutUser } from "../../features/authSlice";

const links = [
  { name: "Dashboard", path: "/admin", icon: FiHome, end: true },
  { name: "Recipes", path: "/admin/recipes", icon: FiBookOpen },
  { name: "Requests", path: "/admin/requests", icon: FiInbox },
  { name: "Users", path: "/admin/users", icon: FiUsers },
  { name: "Audit Logs", path: "/admin/auditlog", icon: FiActivity },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success("Signed out successfully.");
      navigate("/");
    } catch (err) {
      toast.error(err?.message || "Logout failed.");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 h-screen w-68 shrink-0 bg-slate-900 text-slate-200 flex flex-col z-40 transition-transform duration-300 border-r border-slate-800 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F1C] text-white flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
              <PiChefHatFill size={20} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white leading-tight">
                Cookify<span className="text-[#FF6B35]">.</span>
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400">
                Admin Console
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="px-4 py-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-800/60">
            <img
              src={user?.profileImage?.url || "/profile/user.jpg"}
              alt={user?.username || "Admin"}
              onError={(e) => {
                e.currentTarget.src = "/profile/user.jpg";
              }}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-sky-400/40"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">
                {user?.fullName || user?.username}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                Administrator
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/25 font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <link.icon size={18} />
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-1.5">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <FiExternalLink size={17} /> View Live Site
          </Link>
          <button
            type="button"
            onClick={logoutHandler}
            disabled={loading}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/15 transition-colors cursor-pointer"
          >
            <FiLogOut size={17} />
            {loading ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
