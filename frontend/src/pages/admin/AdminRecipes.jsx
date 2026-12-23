import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiEye, FiSearch } from "react-icons/fi";
import { getRecipes } from "../../features/recipeSlice";
import Spinner from "../../components/Spinner";

const AdminRecipes = () => {
  const dispatch = useDispatch();
  const { recipes = [], loading } = useSelector((state) => state.recipe);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    dispatch(getRecipes({}));
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return recipes.filter((r) => {
      const matchSearch =
        !q ||
        r.title?.toLowerCase().includes(q) ||
        r.difficultyLevel?.toLowerCase().includes(q);
      const matchStatus =
        statusFilter === "ALL" ||
        (statusFilter === "PUBLISHED" && r.isPublished && !r.isDeleted) ||
        (statusFilter === "DRAFT" && !r.isPublished && !r.isDeleted) ||
        (statusFilter === "DELETED" && r.isDeleted);
      return matchSearch && matchStatus;
    });
  }, [recipes, search, statusFilter]);

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">All Recipes</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monitor published, draft, and soft-deleted recipes across the platform.
          </p>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold">
          {filtered.length} Total
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search recipes by title or difficulty..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
        >
          <option value="ALL">All Statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="DELETED">Soft Deleted</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm overflow-x-auto">
        {loading ? (
          <Spinner label="Loading recipes..." />
        ) : (
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-left text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Recipe</th>
                <th className="px-5 py-3.5">Difficulty</th>
                <th className="px-5 py-3.5">Engagement</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length > 0 ? (
                filtered.map((r) => (
                  <tr key={r._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={r.dishImage?.url || "/reciepies/resp1.jpg"}
                          alt={r.title}
                          className="h-11 w-14 rounded-xl object-cover shrink-0"
                        />
                        <span className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                          {r.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold">
                        {r.difficultyLevel}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                      {r.likes?.length || 0} likes · {r.views?.length || 0} views
                    </td>
                    <td className="px-5 py-3.5">
                      {r.isDeleted ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                          Deleted
                        </span>
                      ) : r.isPublished ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Active
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        to={`/category/${r.categoryId}/recipe/${r._id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#FF6B35] hover:text-white text-xs font-semibold transition-colors"
                      >
                        <FiEye size={14} /> View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-slate-500">
                    No recipes match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Note: Recipes use soft-deletion to preserve audit trails and allow safe restoration by administrators.
      </p>
    </section>
  );
};

export default AdminRecipes;
