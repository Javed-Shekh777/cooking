import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiArrowLeft, FiEye, FiEyeOff, FiLock, FiUser } from "react-icons/fi";
import { PiChefHatFill } from "react-icons/pi";
import { localloginUser } from "../features/authSlice";

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ username: "", password: "" });
  const [formError, setFormError] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError[name]) {
      setFormError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username or email is required.";
    if (!formData.password) errs.password = "Password is required.";
    if (Object.keys(errs).length > 0) {
      setFormError(errs);
      return;
    }

    try {
      const result = await dispatch(localloginUser(formData)).unwrap();
      toast.success(result?.message || "Welcome back!");
      navigate("/");
    } catch (err) {
      toast.error(err?.message || "Invalid credentials. Please try again.");
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-[#FFFBF7] dark:bg-slate-950 p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 rounded-[2rem] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl">
        {/* Form Side */}
        <div className="p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="inline-flex items-center gap-2">
                <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F1C] text-white flex items-center justify-center shadow-md shadow-[#FF6B35]/20">
                  <PiChefHatFill size={20} />
                </span>
                <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Cookify<span className="text-[#FF6B35]">.</span>
                </span>
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#FF6B35] transition-colors"
              >
                <FiArrowLeft /> Home
              </Link>
            </div>

            <div className="space-y-1.5 mb-7">
              <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                Welcome back
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Sign in to access your saved recipes, comments, and dashboard.
              </p>
            </div>

            <form onSubmit={submitHandler} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Username or Email
                </label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="chef_john or you@email.com"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  />
                </div>
                {formError.username && (
                  <p className="text-xs text-rose-500">{formError.username}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-11 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  >
                    {showPassword ? <FiEyeOff size={17} /> : <FiEye size={17} />}
                  </button>
                </div>
                {formError.password && (
                  <p className="text-xs text-rose-500">{formError.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3.5 rounded-2xl bg-[#FF6B35] hover:bg-[#E85A27] disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-[#FF6B35]/25 transition-all cursor-pointer"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>

          <p className="mt-8 text-sm text-center text-slate-500 dark:text-slate-400">
            Don&apos;t have an account?{" "}
            <Link to="/sign-up" className="text-[#FF6B35] font-bold hover:underline">
              Create one
            </Link>
          </p>
        </div>

        {/* Visual Side */}
        <div className="relative hidden lg:block">
          <img
            src="/reciepies/image 26 (1).jpg"
            alt="Culinary showcase"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-10 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
              Cook · Rate · Share
            </p>
            <h2 className="font-display text-3xl font-bold leading-snug">
              Every great meal starts with a trusted recipe.
            </h2>
            <p className="text-sm text-slate-200 mt-2">
              Join thousands of home cooks and verified chefs sharing culinary passion.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignIn;
