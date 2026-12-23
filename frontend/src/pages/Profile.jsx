import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FaCheckCircle } from "react-icons/fa";
import { FiArrowLeft, FiCamera, FiLogOut, FiSave } from "react-icons/fi";
import {
  userProfile,
  updateProfile,
  logoutUser,
  clearOtpState,
  mailChangeReq,
} from "../features/authSlice";
import NewVerifyMail from "../components/NewVerifyMail";
import Spinner from "../components/Spinner";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, profile, emailChangeSuccess } = useSelector(
    (state) => state.auth
  );
  const [showOtp, setShowOtp] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    mobile: "",
    bio: "",
    dateOfBirth: "",
    location: "",
    role: "",
    gender: "",
  });
  const [oldImage, setOldImage] = useState(null);
  const [newImage, setNewImage] = useState(null);
  const [verifyActive, setVerifyActive] = useState(false);

  useEffect(() => {
    document.title = "Profile — Cookify";
    dispatch(userProfile());
  }, [dispatch, emailChangeSuccess]);

  useEffect(() => {
    if (profile) {
      setFormData({
        fullName: profile.fullName || "",
        username: profile.username || "",
        email: profile.email || "",
        bio: profile?.bio || "",
        role: profile?.role || "",
        dateOfBirth: profile?.dateOfBirth || "",
        location: profile?.location || "",
        mobile: profile?.mobile || "",
        gender: profile?.gender || "",
      });
      setOldImage(profile.profileImage?.url || null);
      setVerifyActive(false);
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "email") {
      setVerifyActive(value !== profile?.email);
    }
  };

  const saveProfile = async () => {
    try {
      const form = new FormData();
      Object.entries(formData).forEach(([k, v]) => form.append(k, v));
      form.append("oldImage", oldImage || "");
      if (newImage) form.append("profileImage", newImage);

      await dispatch(updateProfile(form)).unwrap();
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err?.message || "Failed to save profile.");
    }
  };

  const logoutHandler = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success("Signed out successfully.");
      navigate("/");
    } catch (err) {
      toast.error(err?.message || "Logout failed.");
      navigate("/");
    }
  };

  const handleNewMail = async () => {
    if (!window.confirm("Are you sure you want to change your email address?")) return;
    try {
      const res = await dispatch(mailChangeReq({ newEmail: formData.email })).unwrap();
      toast.success(res.message);
      setShowOtp(true);
    } catch (err) {
      toast.error(err?.message || "Failed to request email change.");
    }
  };

  return (
    <main className="min-h-screen bg-[#FFFBF7] dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#FF6B35] transition-colors"
            >
              <FiArrowLeft /> Back to Home
            </Link>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">
              Profile Settings
            </h1>
          </div>

          <button
            type="button"
            onClick={saveProfile}
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF6B35] hover:bg-[#E85A27] disabled:opacity-60 text-white text-sm font-semibold shadow-md shadow-[#FF6B35]/20 transition-all cursor-pointer"
          >
            <FiSave size={16} /> Save Changes
          </button>
        </div>

        {loading && !profile && <Spinner label="Loading profile..." />}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-sm">
            {error}
          </div>
        )}

        {profile && (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8">
            {/* Avatar Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="relative w-24 h-24 shrink-0">
                <img
                  src={
                    newImage
                      ? URL.createObjectURL(newImage)
                      : oldImage || "/profile/user.jpg"
                  }
                  alt="Profile"
                  onError={(e) => {
                    e.currentTarget.src = "/profile/user.jpg";
                  }}
                  className="w-24 h-24 rounded-full object-cover ring-4 ring-[#FF6B35]/15"
                />
                <label
                  htmlFor="profileImageInput"
                  className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-[#FF6B35] text-white flex items-center justify-center shadow cursor-pointer hover:bg-[#E85A27]"
                  title="Change photo"
                >
                  <FiCamera size={14} />
                </label>
                <input
                  type="file"
                  accept="image/*"
                  id="profileImageInput"
                  className="hidden"
                  onChange={(e) => setNewImage(e.target.files?.[0] || null)}
                />
              </div>

              <div className="space-y-1">
                <h2 className="text-xl font-bold">{profile.fullName || profile.username}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  @{profile.username} · {profile.email}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-[11px] font-bold uppercase tracking-wider">
                    {profile.role}
                  </span>
                  {profile.isVerified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                      <FaCheckCircle size={11} /> Verified
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
              <Field label="Username" name="username" value={formData.username} onChange={handleChange} />
              <Field label="Location" name="location" value={formData.location} onChange={handleChange} placeholder="City, Country" />
              <Field
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth ? formData.dateOfBirth.slice(0, 10) : ""}
                onChange={handleChange}
              />
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                {verifyActive && (
                  <button
                    type="button"
                    onClick={handleNewMail}
                    className="mt-1.5 px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600 cursor-pointer"
                  >
                    Verify New Email
                  </button>
                )}
              </div>
              <Field label="Role" name="role" value={profile.role?.toUpperCase() || ""} disabled />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Bio
              </label>
              <textarea
                name="bio"
                rows={3}
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell the community about your cooking style..."
                className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>

            {/* Chef Info */}
            {profile.role === "CHEF" && profile.chefProfile && (
              <div className="rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#FF6B35]">
                  Chef Profile Credentials
                </h3>
                <div className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">Experience</p>
                    <p className="font-bold">
                      {profile.chefProfile.experienceYears || 0} Years
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Specializations</p>
                    <p className="font-bold">
                      {profile.chefProfile.specialization?.join(", ") || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Certifications</p>
                    <p className="font-bold">
                      {profile.chefProfile.certifications?.join(", ") || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={logoutHandler}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                <FiLogOut /> Sign Out
              </button>

              <Link
                to="/favourites"
                className="text-sm font-semibold text-[#FF6B35] hover:underline"
              >
                View Saved Recipes →
              </Link>
            </div>
          </div>
        )}

        {showOtp && (
          <NewVerifyMail
            onSuccess={() => dispatch(clearOtpState())}
            onClose={() => setShowOtp(false)}
          />
        )}
      </div>
    </main>
  );
};

const Field = ({ label, name, value, onChange, type = "text", disabled = false, placeholder = "" }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      className={`w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35] ${
        disabled
          ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 cursor-not-allowed"
          : "bg-[#FFFBF7] dark:bg-slate-950 border-slate-200 dark:border-slate-700"
      }`}
    />
  </div>
);

export default Profile;
