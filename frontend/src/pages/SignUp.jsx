import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiArrowLeft, FiEye, FiEyeOff, FiPlus, FiX } from "react-icons/fi";
import { PiChefHatFill } from "react-icons/pi";
import { localregisterUser } from "../features/authSlice";

const SPECIALIZATIONS = ["Indian", "Chinese", "Italian", "Mexican", "Japanese", "French"];
const CERTIFICATIONS = [
  "Diploma in Culinary Arts",
  "Food Safety & Hygiene",
  "Professional Chef Training",
  "Catering",
  "Baking & Pastry",
];

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    conPassword: "",
    role: "USER",
    fullName: "",
  });
  const [formError, setFormError] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [experienceYears, setExperienceYears] = useState("");
  const [specialization, setSpecialization] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [specInput, setSpecInput] = useState("");
  const [certInput, setCertInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError[name]) {
      setFormError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const addSpec = () => {
    const val = specInput.trim();
    if (val && !specialization.includes(val)) {
      setSpecialization((prev) => [...prev, val]);
      setSpecInput("");
      setFormError((prev) => ({ ...prev, specialization: "" }));
    }
  };

  const addCert = () => {
    const val = certInput.trim();
    if (val && !certifications.includes(val)) {
      setCertifications((prev) => [...prev, val]);
      setCertInput("");
      setFormError((prev) => ({ ...prev, certifications: "" }));
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required.";
    if (!formData.username.trim()) errs.username = "Username is required.";
    if (!formData.email.trim()) errs.email = "Email is required.";
    if (!formData.password) errs.password = "Password is required.";
    if (formData.password !== formData.conPassword) {
      errs.conPassword = "Passwords do not match.";
    }
    if (formData.role === "CHEF") {
      if (experienceYears === "" || Number(experienceYears) < 0) {
        errs.experienceYears = "Enter valid years of experience.";
      }
      if (specialization.length === 0) {
        errs.specialization = "Add at least one specialization.";
      }
      if (certifications.length === 0) {
        errs.certifications = "Add at least one certification.";
      }
    }

    if (Object.keys(errs).length > 0) {
      setFormError(errs);
      return;
    }

    try {
      const result = await dispatch(
        localregisterUser({
          ...formData,
          experienceYears: experienceYears === "" ? null : Number(experienceYears),
          specialization,
          certifications,
        })
      ).unwrap();
      toast.success(result?.message || "Account created! Please verify your email.");
      navigate(
        `/verify-mail?email=${encodeURIComponent(formData.email)}&username=${encodeURIComponent(formData.username)}`
      );
    } catch (err) {
      toast.error(err?.message || "Registration failed.");
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-[#FFFBF7] dark:bg-slate-950 p-4 py-10">
      <div className="w-full max-w-5xl grid lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl">
        {/* Form Side */}
        <div className="lg:col-span-7 p-7 sm:p-10">
          <div className="flex items-center justify-between mb-6">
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

          <div className="space-y-1 mb-6">
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              Create your account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Join Cookify as a food enthusiast or verified culinary creator.
            </p>
          </div>

          <form onSubmit={submitHandler} className="space-y-4">
            {/* Role Picker */}
            <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800">
              {["USER", "CHEF"].map((roleOption) => (
                <button
                  key={roleOption}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, role: roleOption }))}
                  className={`py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    formData.role === roleOption
                      ? "bg-white dark:bg-slate-900 text-[#FF6B35] shadow-sm"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {roleOption === "USER" ? "🍽️ Food Lover" : "👨‍🍳 Chef Creator"}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                {formError.fullName && <p className="text-xs text-rose-500">{formError.fullName}</p>}
              </div>
              <div className="space-y-1">
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Username"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                {formError.username && <p className="text-xs text-rose-500">{formError.username}</p>}
              </div>
            </div>

            <div className="space-y-1">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
              {formError.email && <p className="text-xs text-rose-500">{formError.email}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  autoComplete="new-password"
                  className="w-full px-4 pr-10 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-3.5 text-slate-400 cursor-pointer"
                >
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
                {formError.password && <p className="text-xs text-rose-500">{formError.password}</p>}
              </div>
              <div className="space-y-1">
                <input
                  type={showPassword ? "text" : "password"}
                  name="conPassword"
                  value={formData.conPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                {formError.conPassword && <p className="text-xs text-rose-500">{formError.conPassword}</p>}
              </div>
            </div>

            {/* Extra Chef Fields */}
            {formData.role === "CHEF" && (
              <div className="rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B35]">
                  Chef Verification Details
                </p>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Years of Experience (0–60)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    placeholder="e.g., 5"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                  {formError.experienceYears && (
                    <p className="text-xs text-rose-500">{formError.experienceYears}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Cuisine Specializations
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={specInput}
                      onChange={(e) => setSpecInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                    >
                      <option value="">Select cuisine...</option>
                      {SPECIALIZATIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={addSpec}
                      className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <FiPlus /> Add
                    </button>
                  </div>
                  {formError.specialization && (
                    <p className="text-xs text-rose-500">{formError.specialization}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {specialization.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-[#FF6B35] text-xs font-semibold"
                      >
                        {s}
                        <button
                          type="button"
                          onClick={() => setSpecialization((prev) => prev.filter((x) => x !== s))}
                          className="cursor-pointer"
                        >
                          <FiX size={13} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Certifications
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={certInput}
                      onChange={(e) => setCertInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                    >
                      <option value="">Select certification...</option>
                      {CERTIFICATIONS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={addCert}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <FiPlus /> Add
                    </button>
                  </div>
                  {formError.certifications && (
                    <p className="text-xs text-rose-500">{formError.certifications}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {certifications.map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
                      >
                        {c}
                        <button
                          type="button"
                          onClick={() => setCertifications((prev) => prev.filter((x) => x !== c))}
                          className="cursor-pointer"
                        >
                          <FiX size={13} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-[#FF6B35] hover:bg-[#E85A27] disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-[#FF6B35]/25 transition-all cursor-pointer"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to="/sign-in" className="text-[#FF6B35] font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>

        {/* Visual Side */}
        <div className="lg:col-span-5 relative hidden lg:block">
          <img
            src="/reciepies/resp4.jpg"
            alt="Fresh healthy salad"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 text-white">
            <h2 className="font-display text-3xl font-bold leading-snug">
              Share your signature recipes with the world.
            </h2>
            <p className="text-sm text-slate-200 mt-2">
              Email OTP verification keeps every creator account secure and authentic.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
