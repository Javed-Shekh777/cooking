import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiSearch } from "react-icons/fi";
import { PiChefHatFill } from "react-icons/pi";

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FFFBF7] dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF6B35]/10 text-[#FF6B35]">
          <PiChefHatFill size={34} />
        </div>
        <p className="text-7xl font-extrabold tracking-tight text-[#FF6B35]">404</p>
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Recipe Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Looks like this dish isn&apos;t on the menu. Check the URL or head back to explore fresh recipes.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF6B35] hover:bg-[#E85A27] text-white text-sm font-semibold shadow-md shadow-[#FF6B35]/20 transition-all"
          >
            <FiArrowLeft size={16} /> Back to Home
          </Link>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all"
          >
            <FiSearch size={16} /> Browse Recipes
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
