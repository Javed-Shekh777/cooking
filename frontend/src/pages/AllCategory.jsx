import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowLeft, FiSearch } from "react-icons/fi";
import { getCategories } from "../features/categorySlice";
import MailBox from "../components/MailBox";
import { CategoryCardSkeleton } from "../components/Spinner";

const AllCategories = () => {
  const dispatch = useDispatch();
  const { loading, categories = [] } = useSelector((state) => state.category);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
    );
  }, [categories, search]);

  return (
    <main className="min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#FF6B35] transition-colors mb-2"
            >
              <FiArrowLeft /> Back to Home
            </Link>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              All Categories
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Browse recipes organized by meal type, cuisine, and flavor profile.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter categories..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <CategoryCardSkeleton key={i} />
            ))
          ) : filtered?.length > 0 ? (
            filtered.map((cat) => (
              <Link
                key={cat._id}
                to={`/category/${cat._id}`}
                className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={cat.categoryImage?.url || "/category/image 20.jpg"}
                    alt={cat.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/category/image 20.jpg";
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white/90 dark:bg-slate-900/85 flex items-center justify-center text-xl shadow">
                    {cat.icon || "🍽️"}
                  </span>
                  {typeof cat.count === "number" && (
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#FF6B35] text-white text-xs font-bold shadow">
                      {cat.count} {cat.count === 1 ? "Recipe" : "Recipes"}
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-1.5">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#FF6B35] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                    {cat.description || "Explore delicious handpicked dishes in this category."}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                No categories found matching &ldquo;{search}&rdquo;.
              </p>
            </div>
          )}
        </div>
      </section>

      <MailBox />
    </main>
  );
};

export default AllCategories;
