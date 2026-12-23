import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiX, FiSliders } from "react-icons/fi";

import { getRecipes, fetchRecommendations } from "../features/recipeSlice";
import { getCategories } from "../features/categorySlice";
import RecipieCard from "../components/RecipieCard";
import MailBox from "../components/MailBox";
import { RecipeCardSkeleton } from "../components/Spinner";

const DIFFICULTIES = ["ALL", "EASY", "MEDIUM", "HARD"];

const Recipes = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const {
    recipes = [],
    loading,
    recommendRecipes = [],
  } = useSelector((state) => state.recipe);
  const { categories = [] } = useSelector((state) => state.category);
  const { user } = useSelector((state) => state.auth);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [difficulty, setDifficulty] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    setSearchQuery(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(getCategories());
    }
  }, [categories.length, dispatch]);

  useEffect(() => {
    if (selectedCategory === "All") {
      dispatch(getRecipes({ isPublished: true }));
    } else {
      dispatch(getRecipes({ categoryId: selectedCategory, isPublished: true }));
    }
  }, [selectedCategory, dispatch]);

  useEffect(() => {
    dispatch(
      fetchRecommendations({
        categoryId: selectedCategory === "All" ? undefined : selectedCategory,
        limit: 4,
      })
    );
  }, [selectedCategory, dispatch]);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = (recipes || []).filter((r) => {
      const matchesSearch =
        !q ||
        r?.title?.toLowerCase().includes(q) ||
        r?.description?.toLowerCase().includes(q) ||
        r?.tags?.some((tg) => tg.toLowerCase().includes(q));
      const matchesDiff =
        difficulty === "ALL" || r?.difficultyLevel === difficulty;
      return matchesSearch && matchesDiff;
    });

    const sorted = [...list];
    if (sortBy === "rating") {
      sorted.sort((a, b) => (b.avgRating || 0) - (a.avgRating || 0));
    } else if (sortBy === "popular") {
      sorted.sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0));
    } else if (sortBy === "quickest") {
      const toMin = (t) => {
        if (!t?.value) return 9999;
        if (t.unit === "h") return t.value * 60;
        if (t.unit === "sec") return t.value / 60;
        return t.value;
      };
      sorted.sort(
        (a, b) =>
          toMin(a.prepTime) + toMin(a.cookTime) - (toMin(b.prepTime) + toMin(b.cookTime))
      );
    } else {
      sorted.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }
    return sorted;
  }, [recipes, searchQuery, difficulty, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setDifficulty("ALL");
    setSortBy("newest");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen">
      {/* Header Banner */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
              Culinary Library
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              Explore All Recipes
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Search by dish name, ingredient tag, category, or difficulty to
              find your next favorite meal.
            </p>
          </div>

          {/* Search + Sort Row */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recipes by title, description, or tag..."
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchParams({});
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <FiX size={16} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <FiSliders className="text-slate-400 hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort recipes"
                className="px-4 py-3 rounded-2xl bg-[#FFFBF7] dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 cursor-pointer"
              >
                <option value="newest">Sort: Newest</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="popular">Sort: Most Liked</option>
                <option value="quickest">Sort: Quickest</option>
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex overflow-x-auto gap-2.5 no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === "All"
                  ? "bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/25"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              All Categories
            </button>
            {categories?.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => setSelectedCategory(cat._id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat._id
                    ? "bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/25"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat.icon && <span className="mr-1.5">{cat.icon}</span>}
                {cat.name}
              </button>
            ))}
          </div>

          {/* Difficulty + Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Difficulty:
              </span>
              {DIFFICULTIES.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    difficulty === lvl
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {lvl === "ALL" ? "All" : lvl}
                </button>
              ))}
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing{" "}
              <span className="font-bold text-slate-900 dark:text-white">
                {filteredRecipes.length}
              </span>{" "}
              {filteredRecipes.length === 1 ? "recipe" : "recipes"}
            </p>
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))
          ) : filteredRecipes.length > 0 ? (
            filteredRecipes.map((recp) => (
              <RecipieCard
                key={recp._id}
                link={`/category/${recp?.categoryId}/recipe/${recp?._id}`}
                imgUrl={recp?.dishImage?.url}
                title={recp?.title}
                prepTime={recp?.prepTime}
                cookTime={recp?.cookTime}
                difficultyLevel={recp?.difficultyLevel}
                tags={recp?.tags}
                avgRating={recp?.avgRating}
                showRating={true}
                likesCount={recp?.likes?.length || 0}
                isLiked={
                  user?._id
                    ? recp?.likes?.some((id) => id?.toString() === user._id)
                    : false
                }
              />
            ))
          ) : (
            <div className="col-span-full text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-4">
              <p className="text-4xl">🍽️</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                No matching recipes found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Try adjusting your search keywords, category, or difficulty filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-full bg-[#FF6B35] text-white text-sm font-semibold hover:bg-[#E85A27] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Recommendations */}
        {recommendRecipes?.length > 0 && (
          <div className="mt-20 pt-14 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35] mb-1">
                Picked For You
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                You May Like These Too
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendRecipes.slice(0, 4).map((recp) => (
                <RecipieCard
                  key={recp._id}
                  title={recp.title}
                  prepTime={recp.prepTime}
                  cookTime={recp.cookTime}
                  difficultyLevel={recp.difficultyLevel}
                  avgRating={recp.avgRating}
                  showRating={true}
                  link={`/category/${recp?.categoryId}/recipe/${recp?._id}`}
                  imgUrl={recp?.dishImage?.url}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      <MailBox />
    </main>
  );
};

export default Recipes;
