import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiCheckCircle, FiArrowRight } from "react-icons/fi";

const MailBox = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("Welcome aboard! You're subscribed to weekly recipes.");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 no-print">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white px-6 py-14 sm:px-12 sm:py-16 shadow-2xl">
        {/* Decorative radial glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF6B35]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-400/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <FiMail size={14} /> Weekly Culinary Digest
          </span>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Deliciousness delivered to your inbox
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Get hand-picked seasonal recipes, chef tips, nutrition guides, and
            fresh cooking inspiration from our community every Friday.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-semibold">
              <FiCheckCircle size={20} />
              Thanks for subscribing! Check your inbox soon.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/15"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E85A27] text-white text-sm font-semibold shadow-lg shadow-[#FF6B35]/30 transition-all cursor-pointer shrink-0"
              >
                Subscribe <FiArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default MailBox;
