import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import Sidemenu from "./Sidemenu";

const ChefLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#FFFBF7] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidemenu isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className="flex-1 flex flex-col min-w-0 h-screen">
        {/* Mobile Topbar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open chef navigation"
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <FiMenu size={22} />
          </button>
          <span className="font-display font-bold text-lg">Chef Studio</span>
          <span className="w-9" />
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ChefLayout;
