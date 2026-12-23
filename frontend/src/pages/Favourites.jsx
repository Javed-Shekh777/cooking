import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowLeft, FiBookmark, FiHeart, FiSearch } from "react-icons/fi";
import { getRecipes } from "../features/recipeSlice";
import RecipieCard from "../components/RecipieCard";
import { RecipeCardSkeleton } from "../components/Spinner";

export default function Favorites() {
  const dispatch = useDispatch();
  const { recipes = [], loading } = useSelector((state) => state.recipe);
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("saved");
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getRecipes({ isPublished: true }));
  }, [dispatch]);

  const savedRecipes = useMemo(() => {
    if (!user?._id) return [];
    return recipes.filter((r) =>
      r.saves?.some((id) => id?.toString() === user._id?.toString())
    );
  }, [recipes, user]);

  const likedRecipes = useMemo(() => {
    if (!user?._id) return [];
    return recipes.filter((r) =>
      r.likes?.some((id) => id?.toString() === user._id?.toString())
    );
  }, [recipes, user]);

  const displayList = useMemo(() => {
    const base = activeTab === "saved" ? savedRecipes : likedRecipes;
    const q = search.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (r) =>
        r.title?.toLowerCase().includes(q) ||
        r.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [activeTab, savedRecipes, likedRecipes, search]);

  return (
    <main className="min-h-screen bg-[#FFFBF7] dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#FF6B35] transition-colors"
            >
              <FiArrowLeft /> Back to Home
            </Link>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">
              Your Recipe Collection
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              All recipes you have bookmarked or liked across Cookify.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search collection..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="inline-flex p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("saved")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "saved"
                ? "bg-[#FF6B35] text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-[#FF6B35]"
            }`}
          >
            <FiBookmark size={16} /> Saved ({savedRecipes.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("liked")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "liked"
                ? "bg-[#FF6B35] text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-[#FF6B35]"
            }`}
          >
            <FiHeart size={16} /> Liked ({likedRecipes.length})
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <RecipeCardSkeleton key={i} />)
          ) : displayList.length > 0 ? (
            displayList.map((recp) => (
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
                isLiked={likedRecipes.some((x) => x._id === recp._id)}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
              <p className="text-4xl">{activeTab === "saved" ? "🔖" : "❤️"}</p>
              <h2 className="text-xl font-bold">
                No {activeTab} recipes yet
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Explore our culinary library and {activeTab === "saved" ? "bookmark" : "like"} dishes you want to cook again.
              </p>
              <Link
                to="/recipes"
                className="inline-block mt-2 px-6 py-2.5 rounded-full bg-[#FF6B35] text-white text-sm font-semibold hover:bg-[#E85A27] transition-colors"
              >
                Explore Recipes
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
