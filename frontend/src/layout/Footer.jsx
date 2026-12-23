import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import { PiChefHatFill } from "react-icons/pi";

const Footer = () => {
  const menuSections = [
    {
      title: "Explore",
      links: [
        { label: "Home", to: "/" },
        { label: "Browse Recipes", to: "/recipes" },
        { label: "Categories", to: "/all-category" },
        { label: "Culinary Blog", to: "/blog" },
      ],
    },
    {
      title: "Platform",
      links: [
        { label: "About Cookify", to: "/about" },
        { label: "Contact Support", to: "/contact" },
        { label: "Become a Chef", to: "/sign-up" },
        { label: "Saved Recipes", to: "/favourites" },
      ],
    },
    {
      title: "Tech Stack",
      links: [
        { label: "React 19 & Vite", to: "/about" },
        { label: "Redux Toolkit", to: "/about" },
        { label: "Node.js & Express 5", to: "/about" },
        { label: "MongoDB & Mongoose", to: "/about" },
      ],
    },
  ];

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 no-print transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 py-14 border-b border-slate-200/80 dark:border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF9F1C] text-white flex items-center justify-center shadow-md shadow-[#FF6B35]/20">
                <PiChefHatFill size={22} />
              </span>
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Cookify<span className="text-[#FF6B35]">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              A full-stack MERN culinary platform for discovering tested recipes,
              tracking nutrition facts, collaborating with chefs, and managing
              content with role-based access control.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { Icon: FaGithub, label: "GitHub", href: "https://github.com" },
                { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
                { Icon: FaTwitter, label: "Twitter", href: "https://twitter.com" },
                { Icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#FF6B35] hover:text-white transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {menuSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="hover:text-[#FF6B35] dark:hover:text-[#FF6B35] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Cookify
            </span>
            . Built as a Full-Stack MERN Academic Project by{" "}
            <span className="text-[#FF6B35] font-semibold">Javed Akhtar</span>.
          </p>
          <p className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
            MongoDB · Express 5 · React 19 · Node.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
