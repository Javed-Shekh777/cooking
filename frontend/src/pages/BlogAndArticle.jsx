import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiClock, FiArrowRight } from "react-icons/fi";
import MailBox from "../components/MailBox";
import { BLOG_ARTICLES } from "../data/articles";

const BlogAndArticle = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(BLOG_ARTICLES.map((a) => a.category))];

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_ARTICLES.filter((a) => {
      const matchCat =
        selectedCategory === "All" || a.category === selectedCategory;
      const matchSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [search, selectedCategory]);

  const featured = BLOG_ARTICLES[0];

  return (
    <main className="min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
            Culinary Journal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Blog &amp; Cooking Guides
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Practical kitchen techniques, spice deep-dives, nutrition habits,
            and stories from our community of chefs and food creators.
          </p>
        </div>

        {/* Search + Filter */}
        <div className="max-w-3xl mx-auto space-y-5 mb-14">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, tips, or tags..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/20"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#FF6B35]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Story */}
        {selectedCategory === "All" && !search && (
          <Link
            to={`/blog/${featured.id}`}
            className="group grid lg:grid-cols-12 gap-8 items-center rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all mb-14"
          >
            <div className="lg:col-span-6 h-72 lg:h-full overflow-hidden">
              <img
                src={featured.coverImg}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold uppercase tracking-wider">
                Featured · {featured.category}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-[#FF6B35] transition-colors">
                {featured.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <img
                    src={featured.authorImg}
                    alt={featured.author}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {featured.author}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      {featured.date} · <FiClock size={11} /> {featured.readTime}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#FF6B35]">
                  Read <FiArrowRight />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.id}`}
                className="group flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={article.coverImg}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/90 text-xs font-bold text-[#FF6B35] shadow-sm">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-6 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#FF6B35] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {article.tags.map((tg) => (
                      <span
                        key={tg}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                      >
                        #{tg}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <img
                        src={article.authorImg}
                        alt={article.author}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {article.author}
                      </span>
                    </div>
                    <span className="flex items-center gap-1">
                      <FiClock size={12} /> {article.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-14 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-slate-500 dark:text-slate-400">
                No articles match your search.
              </p>
            </div>
          )}
        </div>
      </section>

      <MailBox />
    </main>
  );
};

export default BlogAndArticle;
