import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FaBars, FaBookmark, FaRegUser } from "react-icons/fa6";
import { FiLogOut, FiGrid, FiSettings } from "react-icons/fi";
import { MdLightMode, MdModeNight } from "react-icons/md";
import { PiChefHatFill } from "react-icons/pi";
import { RxCross1 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../features/authSlice";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/recipes", label: "Recipes" },
  { to: "/all-category", label: "Categories" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [showProfileBar, setShowProfileBar] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("cookify-theme") || "light";
    }
    return "light";
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { user } = useSelector((state) => state.auth);
  const profileRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("cookify-theme", mode);
  }, [mode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setShowProfileBar(false);
    setIsMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileBar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMode = () => setMode((prev) => (prev === "dark" ? "light" : "dark"));

  const logoutHandler = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success("Logged out successfully.");
      navigate("/");
    } catch (err) {
      toast.error(err?.message || "Logout failed.");
      navigate("/");
    } finally {
      setLoading(false);
      setShowProfileBar(false);
    }
  };

  const dashboardPath =
    user?.role === "ADMIN" ? "/admin" : user?.role === "CHEF" ? "/chef" : null;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 no-print ${
        scrolled
          ? "bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl shadow-sm border-b border-slate-200/70 dark:border-slate-800"
          : "bg-[#FFFBF7]/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/70"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-18">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Cookify Home"
        >
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F1C] text-white flex items-center justify-center shadow-md shadow-[#FF6B35]/25 group-hover:scale-105 transition-transform">
            <PiChefHatFill size={22} />
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Cookify<span className="text-[#FF6B35]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#FF6B35]/10 text-[#FF6B35] font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:text-[#FF6B35] dark:hover:text-[#FF6B35] hover:bg-slate-100 dark:hover:bg-slate-800/70"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleMode}
            title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle color theme"
            className="h-10 w-10 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-amber-400 hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all cursor-pointer"
          >
            {mode === "dark" ? <MdLightMode size={20} /> : <MdModeNight size={20} />}
          </button>

          {/* User Menu / Sign In */}
          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setShowProfileBar((prev) => !prev)}
                className="flex items-center gap-2 p-1 pr-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#FF6B35] transition-all cursor-pointer"
              >
                <img
                  src={user?.profileImage?.url || "/profile/user.jpg"}
                  alt={user?.username || "Profile"}
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-[#FF6B35]/20"
                  onError={(e) => {
                    e.currentTarget.src = "/profile/user.jpg";
                  }}
                />
                <span className="hidden lg:inline text-sm font-semibold text-slate-700 dark:text-slate-200 max-w-[100px] truncate">
                  {user?.fullName?.split(" ")[0] || user?.username}
                </span>
              </button>

              {showProfileBar && (
                <div className="absolute right-0 mt-2.5 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl p-2 z-50">
                  <div className="px-3 py-2.5 border-b border-slate-100 dark:border-slate-800 mb-1.5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {user?.fullName || user?.username}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {user?.email}
                    </p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#FF6B35]/10 text-[#FF6B35]">
                      {user?.role}
                    </span>
                  </div>

                  <Link
                    to="/profile"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <FaRegUser className="text-slate-400" />
                    My Profile
                  </Link>

                  <Link
                    to="/favourites"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <FaBookmark className="text-slate-400" />
                    Saved Recipes
                  </Link>

                  {dashboardPath && (
                    <Link
                      to={dashboardPath}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <FiGrid className="text-slate-400" />
                      {user?.role === "ADMIN" ? "Admin Console" : "Chef Studio"}
                    </Link>
                  )}

                  {user?.role === "CHEF" && (
                    <Link
                      to="/chef/setting"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <FiSettings className="text-slate-400" />
                      Studio Settings
                    </Link>
                  )}

                  <div className="border-t border-slate-100 dark:border-slate-800 mt-1.5 pt-1.5">
                    <button
                      type="button"
                      onClick={logoutHandler}
                      disabled={loading}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                    >
                      <FiLogOut />
                      {loading ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/sign-in"
                className="hidden sm:inline-flex px-4 py-2 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#FF6B35] transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/sign-up"
                className="px-4 sm:px-5 py-2 rounded-full text-sm font-semibold bg-[#FF6B35] hover:bg-[#E85A27] text-white shadow-md shadow-[#FF6B35]/25 transition-all"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden h-10 w-10 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {isMobileNavOpen ? <RxCross1 size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileNavOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-4 py-4 space-y-1 shadow-lg">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#FF6B35]/10 text-[#FF6B35] font-semibold"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {!user && (
            <Link
              to="/sign-in"
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-center mt-2 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
