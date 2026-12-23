import React, { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowLeft } from "react-icons/fi";
import { getRecipes } from "../features/recipeSlice";
import { getCategories } from "../features/categorySlice";
import RecipieCard from "../components/RecipieCard";
import MailBox from "../components/MailBox";
import { RecipeCardSkeleton } from "../components/Spinner";

const CategoryRecipe = () => {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const { loading, recipes = [] } = useSelector((state) => state.recipe);
  const { categories = [] } = useSelector((state) => state.category);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(getCategories());
    }
  }, [categories.length, dispatch]);

  useEffect(() => {
    if (categoryId) {
      dispatch(getRecipes({ categoryId, isPublished: true }));
    }
  }, [categoryId, dispatch]);

  const currentCategory = useMemo(
    () => categories.find((c) => c._id === categoryId),
    [categories, categoryId]
  );

  return (
    <main className="min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/all-category"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#FF6B35] transition-colors mb-6"
        >
          <FiArrowLeft /> Back to Categories
        </Link>

        {/* Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-8 sm:p-10 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
              Category Collection
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              {currentCategory?.icon && <span>{currentCategory.icon}</span>}
              {currentCategory?.name || "Recipes"}
            </h1>
            {currentCategory?.description && (
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                {currentCategory.description}
              </p>
            )}
          </div>
          <span className="inline-flex shrink-0 px-4 py-2 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-sm font-bold">
            {recipes.length} {recipes.length === 1 ? "Recipe" : "Recipes"}
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))
          ) : recipes.length > 0 ? (
            recipes.map((recp) => (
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
            <div className="col-span-full text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
              <p className="text-4xl">🍳</p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                No recipes in this category yet
              </h2>
              <Link
                to="/recipes"
                className="inline-block mt-2 px-5 py-2.5 rounded-full bg-[#FF6B35] text-white text-sm font-semibold hover:bg-[#E85A27] transition-colors"
              >
                Explore All Recipes
              </Link>
            </div>
          )}
        </div>
      </section>

      <MailBox />
    </main>
  );
};

export default CategoryRecipe;
