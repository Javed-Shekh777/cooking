import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiUser, FiShield, FiArrowRight, FiBookOpen } from "react-icons/fi";

const Setting = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
          Preferences
        </p>
        <h1 className="font-display text-3xl font-bold mt-1">
          Chef Studio Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage your creator account details, credentials, and publishing guidelines.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="h-11 w-11 rounded-2xl bg-orange-100 dark:bg-orange-950/50 text-[#FF6B35] flex items-center justify-center">
            <FiUser size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold">Profile &amp; Avatar</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Update your name, bio, location, email verification, and profile picture.
            </p>
          </div>
          <Link
            to="/profile"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B35] hover:underline"
          >
            Open Profile Settings <FiArrowRight />
          </Link>
        </div>

        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="h-11 w-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
            <FiShield size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold">Creator Status</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Signed in as{" "}
              <span className="font-bold text-slate-800 dark:text-white">
                @{user?.username}
              </span>{" "}
              with{" "}
              <span className="font-bold text-emerald-600">{user?.role}</span>{" "}
              permissions.
            </p>
          </div>
          <Link
            to="/chef/requests"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:underline"
          >
            View Deletion Requests <FiArrowRight />
          </Link>
        </div>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
          <FiBookOpen className="text-[#FF6B35]" /> Publishing Guidelines
        </div>
        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2 list-disc list-inside">
          <li>Always include accurate ingredient measurements and units.</li>
          <li>Add nutrition details so readers can track calories and macros.</li>
          <li>Upload high-resolution landscape dish photos for best card appearance.</li>
          <li>Recipe and category deletions go through Admin approval to protect data integrity.</li>
        </ul>
      </div>
    </section>
  );
};

export default Setting;
