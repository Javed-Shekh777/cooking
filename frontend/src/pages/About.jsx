import React from "react";
import { FiDatabase, FiLayers, FiLock, FiUploadCloud } from "react-icons/fi";
import MailBox from "../components/MailBox";

const teams = [
  { id: 1, url: "/profile/Ellipse 2 (4).jpg", name: "Anjali Verma", designation: "Pastry Chef" },
  { id: 2, url: "/profile/Ellipse 2 (3).jpg", name: "Ravi Kapoor", designation: "Grill Master" },
  { id: 3, url: "/profile/Ellipse 2 (1).jpg", name: "Meera Singh", designation: "Food Blogger" },
  { id: 4, url: "/profile/Ellipse 2 (4).jpg", name: "Arjun Das", designation: "Recipe Curator" },
  { id: 5, url: "/profile/Ellipse 2 (5).jpg", name: "Neha Sharma", designation: "Nutritionist" },
  { id: 6, url: "/profile/Ellipse 2 (3).jpg", name: "Karan Mehta", designation: "Sous Chef" },
];

const architecture = [
  {
    icon: FiLayers,
    title: "Frontend Architecture",
    desc: "React 19, Vite 7, Redux Toolkit for global state, React Router v7, Tailwind CSS v4, Framer Motion & Recharts.",
  },
  {
    icon: FiDatabase,
    title: "Backend & Database",
    desc: "Node.js with Express 5 REST APIs, MongoDB & Mongoose schemas with text indexes, transactions & audit trails.",
  },
  {
    icon: FiLock,
    title: "Security & Auth",
    desc: "JWT Access/Refresh token rotation, bcrypt password hashing, email OTP verification, Helmet & role-based guards.",
  },
  {
    icon: FiUploadCloud,
    title: "Media Pipeline",
    desc: "Multer memory buffers streamed directly to Cloudinary for dish images, step photos, and cooking videos.",
  },
];

const About = () => {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* Hero */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
              About Cookify
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-900 dark:text-white">
              Bringing food lovers, home cooks, and chefs together on one modern platform
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              We believe food is more than just sustenance — it is a celebration of
              culture, creativity, and connection. Cookify was built as a full-stack
              MERN academic project to showcase real-world software engineering,
              clean UX, and role-based workflows.
            </p>
          </div>

          <div className="rounded-[2rem] overflow-hidden shadow-xl">
            <img
              src="/reciepies/image 26 (1).jpg"
              alt="Culinary preparation"
              className="w-full h-[320px] sm:h-[440px] object-cover"
            />
          </div>
        </section>

        {/* System Architecture */}
        <section className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
              Academic Project Overview
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Built on Production-Grade MERN Stack
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {architecture.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm space-y-3"
              >
                <div className="h-11 w-11 rounded-2xl bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center">
                  <item.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission Split */}
        <section className="grid lg:grid-cols-2 gap-10 items-center rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
          <div className="space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Simple, accessible recipes for everyone
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              From quick student meals to elaborate weekend feasts, every recipe on
              Cookify includes structured ingredient checklists, interactive step
              tracking, nutrition tables, and nested community discussions so you
              can cook with confidence.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { label: "Role Modules", value: "3" },
                { label: "API Routes", value: "30+" },
                { label: "Data Models", value: "9" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="p-4 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-center"
                >
                  <p className="text-2xl font-extrabold text-[#FF6B35]">{s.value}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-md">
            <img
              src="/reciepies/image 26 (3).jpg"
              alt="Fresh ingredients and plated meal"
              className="w-full h-80 object-cover"
            />
          </div>
        </section>

        {/* Team */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
              Culinary Community
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Meet Our Featured Creators
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {teams.map((t) => (
              <div
                key={t.id}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-4 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <img
                  src={t.url}
                  alt={t.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover mb-3 ring-4 ring-[#FF6B35]/10 group-hover:ring-[#FF6B35]/30 transition-all"
                />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.designation}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <MailBox />
    </main>
  );
};

export default About;
