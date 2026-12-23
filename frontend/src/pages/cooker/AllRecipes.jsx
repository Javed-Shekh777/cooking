import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiEdit2,
  FiTrash2,
  FiEye,
  FiSearch,
  FiPlusCircle,
  FiHeart,
  FiMessageCircle,
  FiShare2,
} from "react-icons/fi";
import { MdOutlineTimer } from "react-icons/md";
import { getRecipes } from "../../features/recipeSlice";
import DeletionRequestForm from "../../components/DeletionRequestForm";
import { RecipeCardSkeleton } from "../../components/Spinner";

const AllRecipes = () => {
  const { recipes = [], loading } = useSelector((state) => state.recipe);
  const [showDelForm, setShowDelForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getRecipes({}));
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return recipes;
    return recipes.filter(
      (r) =>
        r.title?.toLowerCase().includes(q) ||
        r.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [recipes, search]);

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Manage Recipes</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filtered.length} recipes in your studio catalog
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30"
            />
          </div>
          <Link
            to="/chef/recipe/add"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B35] hover:bg-[#E85A27] text-white text-sm font-semibold shadow-md shadow-[#FF6B35]/20 transition-all"
          >
            <FiPlusCircle /> Add Recipe
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <RecipeCardSkeleton key={i} />)
        ) : filtered.length > 0 ? (
          filtered.map((recp) => (
            <div
              key={recp._id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                {recp?.dishImage?.url ? (
                  <img
                    src={recp.dishImage.url}
                    alt={recp.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="/reciepies/resp1.jpg"
                    alt={recp.title}
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    recp.isPublished
                      ? "bg-emerald-500 text-white"
                      : "bg-amber-500 text-white"
                  }`}
                >
                  {recp.isPublished ? "Published" : "Draft"}
                </span>
                <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-lg line-clamp-1">
                  {recp.title}
                </h3>
              </div>

              <div className="p-5 flex-1 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {recp.tags?.slice(0, 3).map((tg, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FF6B35]/10 text-[#FF6B35]"
                    >
                      #{tg}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MdOutlineTimer size={15} className="text-[#FF6B35]" />
                    {recp.prepTime?.value || 0} {recp.prepTime?.unit || "min"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FiHeart className="text-rose-500" /> {recp.likes?.length || 0}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FiMessageCircle /> {recp.commentsCount || 0}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FiShare2 /> {recp.shares?.length || 0}
                  </span>
                </div>

                <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
                  <Link
                    to={`/category/${recp.categoryId}/recipe/${recp._id}`}
                    title="Preview recipe"
                    className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 hover:bg-sky-500 hover:text-white transition-colors"
                  >
                    <FiEye size={16} />
                  </Link>
                  <Link
                    to={`/chef/recipe/edit/${recp._id}`}
                    title="Edit recipe"
                    className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 hover:text-white transition-colors"
                  >
                    <FiEdit2 size={16} />
                  </Link>
                  <button
                    type="button"
                    title="Request deletion"
                    onClick={() => {
                      setSelectedItem(recp._id);
                      setShowDelForm(true);
                    }}
                    className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
            <p className="text-4xl">📝</p>
            <h3 className="text-lg font-bold">No recipes found</h3>
            <Link
              to="/chef/recipe/add"
              className="inline-block px-5 py-2.5 rounded-full bg-[#FF6B35] text-white text-sm font-semibold"
            >
              Create Your First Recipe
            </Link>
          </div>
        )}
      </div>

      {showDelForm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <DeletionRequestForm
              onClose={() => setShowDelForm(false)}
              id={selectedItem}
              type="RECIPE"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default AllRecipes;
