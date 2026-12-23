import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiPrinter, FiArrowLeft, FiCheck } from "react-icons/fi";
import { PiForkKnifeBold } from "react-icons/pi";
import { FaCircleCheck, FaStopwatch, FaFire } from "react-icons/fa6";
import { GoShare } from "react-icons/go";
import { FaBookmark, FaHeart, FaStar, FaUsers } from "react-icons/fa";

import {
  addComment,
  deleteComment,
  fetchRecommendations,
  getComments,
  getRecipe,
  recipeLikeDish,
  recipeSave,
  recipeShare,
  submitRating,
  toggleCommentLike,
} from "../features/recipeSlice";
import Spinner from "../components/Spinner";
import MailBox from "../components/MailBox";
import RecipieCard from "../components/RecipieCard";
import ShareOptions from "../components/ShareOptions";
import CommentsSection from "../components/CommentSection";
import { FRONTEND_URL } from "../constans";
import { IsUserLikedRecipe } from "../services/features";
import "./recipeDetails.css";

const RecipeDetails = () => {
  const { categoryId, id, recipeId: paramRecipeId } = useParams();
  const recipeId = paramRecipeId || id;

  const dispatch = useDispatch();
  const { recipe, recipeMeta, loading, comments, recommendRecipes } =
    useSelector((state) => state.recipe);
  const { user } = useSelector((state) => state.auth);

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showShareOption, setShowShareOption] = useState(false);
  const [newCommentText, setNewCommentText] = useState("");
  const [openMenu, setOpenMenu] = useState({ id: null, type: null });
  const [shownReplies, setShownReplies] = useState([]);
  const [replyingToCommentId, setReplyingToCommentId] = useState(null);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});

  useEffect(() => {
    setCheckedIngredients({});
    setCompletedSteps({});
    if (recipeId) {
      dispatch(getRecipe(recipeId));
      dispatch(getComments(recipeId));
      dispatch(fetchRecommendations({ recipeId, limit: 4, categoryId }));
    }
  }, [recipeId, categoryId, dispatch]);

  useEffect(() => {
    if (recipe && user?._id) {
      const { isLiked, isSaved } = IsUserLikedRecipe(recipe, user._id);
      setLiked(isLiked);
      setSaved(isSaved);
    }
  }, [recipe, recipeMeta, user]);

  let formattedDate = "";
  if (recipe?.createdAt) {
    formattedDate = new Date(recipe.createdAt).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  const toggleIngredient = (key) => {
    setCheckedIngredients((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleStep = (stepNumber) => {
    setCompletedSteps((prev) => ({ ...prev, [stepNumber]: !prev[stepNumber] }));
  };

  const totalSteps = recipe?.directions?.length || 0;
  const doneStepsCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPct = totalSteps > 0 ? Math.round((doneStepsCount / totalSteps) * 100) : 0;

  const toggleMoreMenu = (itemId, type) => {
    setOpenMenu((prev) =>
      prev.id === itemId && prev.type === type
        ? { id: null, type: null }
        : { id: itemId, type }
    );
  };

  const startReply = (commentId) => setReplyingToCommentId(commentId);

  const toggleReplies = (commentId) => {
    setShownReplies((prev) =>
      prev.includes(commentId)
        ? prev.filter((item) => item !== commentId)
        : [...prev, commentId]
    );
  };

  const handleAddComment = async () => {
    if (!user) {
      toast.error("Please sign in to post a comment.");
      return;
    }
    try {
      if (!newCommentText.trim()) return;
      const res = await dispatch(
        addComment({
          recipeId,
          text: newCommentText,
          parentId: replyingToCommentId,
        })
      ).unwrap();
      setNewCommentText("");
      setReplyingToCommentId(null);
      toast.success(res.message || "Comment added!");
    } catch (error) {
      toast.error(error?.message || "Failed to add comment.");
    }
  };

  const handleLikeComment = (commentId) => {
    if (!user) {
      toast.error("Please sign in to like comments.");
      return;
    }
    dispatch(toggleCommentLike(commentId));
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await dispatch(deleteComment(commentId)).unwrap();
      setOpenMenu({ id: null, type: null });
      toast.success("Comment deleted.");
    } catch (error) {
      toast.error(error?.message || "Could not delete comment.");
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error("Please sign in to like this recipe.");
      return;
    }
    setLiked((prev) => !prev);
    try {
      const res = await dispatch(recipeLikeDish(recipeId)).unwrap();
      setLiked(res.data.isLiked);
      toast.success(res.message);
    } catch (err) {
      setLiked((prev) => !prev);
      toast.error(err?.message || "Action failed.");
    }
  };

  const handleSave = async () => {
    if (!user) {
      toast.error("Please sign in to save this recipe.");
      return;
    }
    setSaved((prev) => !prev);
    try {
      const res = await dispatch(recipeSave(recipeId)).unwrap();
      setSaved(res.data.isSaved);
      toast.success(res.message);
    } catch (err) {
      setSaved((prev) => !prev);
      toast.error(err?.message || "Action failed.");
    }
  };

  const handleShare = async () => {
    try {
      await dispatch(recipeShare(recipeId)).unwrap();
      setShowShareOption(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRatingClick = async (starValue) => {
    if (!user) {
      toast.error("Please sign in to rate this recipe.");
      return;
    }
    try {
      await dispatch(submitRating({ recipeId: recipe._id, rating: starValue })).unwrap();
      toast.success(`Rated ${starValue} star${starValue > 1 ? "s" : ""}!`);
    } catch (err) {
      toast.error(err?.message || "Rating failed.");
    }
  };

  if (loading && !recipe?._id) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner label="Loading recipe details..." />
      </div>
    );
  }

  if (!recipe?._id) {
    return (
      <div className="text-center py-24 px-4 space-y-4">
        <p className="text-5xl">😕</p>
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Recipe not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          The recipe you&apos;re looking for may have been removed or the URL is incorrect.
        </p>
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF6B35] text-white text-sm font-semibold hover:bg-[#E85A27] transition-colors"
        >
          <FiArrowLeft /> Browse Recipes
        </Link>
      </div>
    );
  }

  const videoUrl = recipe.dishVideo?.url || recipe.video?.url;
  const shareUrl = `${FRONTEND_URL || window.location.origin}/category/${
    categoryId || recipe.categoryId
  }/recipe/${recipeId}`;

  return (
    <main className="min-h-screen">
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Back Breadcrumb */}
        <Link
          to="/recipes"
          className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#FF6B35] transition-colors mb-6"
        >
          <FiArrowLeft /> Back to Recipes
        </Link>

        {/* Title & Actions Row */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {recipe.difficultyLevel && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold uppercase tracking-wider">
                  <FaFire size={11} /> {recipe.difficultyLevel}
                </span>
              )}
              {recipe.avgRating > 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  <FaStar size={11} /> {Number(recipe.avgRating).toFixed(1)} (
                  {recipe.totalRatings || 0} ratings)
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
              {recipe.title}
            </h1>

            {/* Author + Meta Strip */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2.5 pr-5 sm:border-r border-slate-200 dark:border-slate-700">
                <img
                  src={recipe.author?.profileImage?.url || recipe.author?.profilePic || "/profile/user.jpg"}
                  alt={recipe.author?.username || "Chef"}
                  onError={(e) => {
                    e.currentTarget.src = "/profile/user.jpg";
                  }}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-[#FF6B35]/20"
                />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white leading-tight">
                    {recipe.author?.username || "Cookify Chef"}
                  </p>
                  <p className="text-xs text-slate-500">{formattedDate || "Recently published"}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FaStopwatch className="text-[#FF6B35]" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Prep</p>
                  <p className="font-semibold">
                    {recipe.prepTime?.value || "-"} {recipe.prepTime?.unit || ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <PiForkKnifeBold className="text-emerald-500" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Cook</p>
                  <p className="font-semibold">
                    {recipe.cookTime?.value || "-"} {recipe.cookTime?.unit || ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FaUsers className="text-sky-500" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Servings</p>
                  <p className="font-semibold">{recipe.servings || "-"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Print & Share */}
          <div className="no-print flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all cursor-pointer"
            >
              <FiPrinter size={18} /> Print
            </button>
            <button
              type="button"
              onClick={() => setShowShareOption(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FF6B35] hover:bg-[#E85A27] text-white text-sm font-semibold shadow-md shadow-[#FF6B35]/25 transition-all cursor-pointer"
            >
              <GoShare size={18} /> Share
            </button>
          </div>
        </header>

        {/* Media + Nutrition Grid */}
        <section className="grid lg:grid-cols-12 gap-8 mt-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 shadow-lg border border-slate-200/70 dark:border-slate-800">
              {videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  poster={recipe.dishImage?.url}
                  className="w-full aspect-video object-cover"
                />
              ) : (
                <img
                  src={recipe.dishImage?.url || "/reciepies/resp3.jpg"}
                  alt={recipe.title}
                  onError={(e) => {
                    e.currentTarget.src = "/reciepies/resp3.jpg";
                  }}
                  className="w-full aspect-[16/10] object-cover"
                />
              )}
            </div>

            {/* Interactive Rating / Like / Save bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Rate:
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRatingClick(star)}
                      aria-label={`Rate ${star} stars`}
                      className="hover:scale-125 transition-transform cursor-pointer p-0.5"
                    >
                      <FaStar
                        size={20}
                        className={
                          star <= Math.round(recipe?.avgRating || 0)
                            ? "text-amber-400"
                            : "text-slate-300 dark:text-slate-700"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleLike}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    liked
                      ? "bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  }`}
                >
                  <FaHeart className={liked ? "text-rose-500" : ""} />
                  <span>{recipeMeta?.likesCount || 0}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    saved
                      ? "bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-950/40"
                  }`}
                >
                  <FaBookmark className={saved ? "text-sky-500" : ""} />
                  <span>{saved ? "Saved" : "Save"} ({recipeMeta?.savesCount || 0})</span>
                </button>
              </div>
            </div>

            {/* Description & Tags */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                {recipe.description}
              </p>
              {recipe.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {recipe.tags.map((tag, idx) => (
                    <Link
                      key={idx}
                      to={`/recipes?q=${encodeURIComponent(tag)}`}
                      className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#FF6B35]/10 hover:text-[#FF6B35] text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Nutrition Card */}
          <aside className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#FFF1EB] to-[#E7F9FD] dark:from-slate-900 dark:to-slate-800 border border-slate-200/70 dark:border-slate-700 p-6 sm:p-7 shadow-sm sticky top-24">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
              Nutrition Information
            </h2>
            <div className="divide-y divide-slate-200/80 dark:divide-slate-700/80">
              {recipe.nutrients?.length ? (
                recipe.nutrients.map((nt, idx) => (
                  <div
                    key={nt._id || nt.name || idx}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {nt.name}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {nt.quantity || "-"} {nt.unit || ""}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No nutrition facts added for this recipe.
                </p>
              )}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-5 leading-relaxed">
              *Estimated nutritional values per serving provided by the recipe author.
            </p>
          </aside>
        </section>

        {/* Ingredients + Directions Split */}
        <section className="grid lg:grid-cols-12 gap-10 mt-14">
          {/* Interactive Ingredients Checklist */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Ingredients
                </h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {recipe.ingredients?.length || 0} items
                </span>
              </div>

              <ul className="space-y-2.5">
                {recipe.ingredients?.map(({ name, quantity, unit, _id }, idx) => {
                  const key = _id || `${name}-${idx}`;
                  const checked = !!checkedIngredients[key];
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => toggleIngredient(key)}
                        className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                          checked
                            ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60 opacity-75"
                            : "bg-[#FFFBF7] dark:bg-slate-950 border-slate-200/70 dark:border-slate-800 hover:border-[#FF6B35]/50"
                        }`}
                      >
                        <span
                          className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                            checked
                              ? "bg-emerald-500 border-emerald-500 text-white"
                              : "border-slate-300 dark:border-slate-600"
                          }`}
                        >
                          {checked && <FiCheck size={12} />}
                        </span>
                        <span
                          className={`flex-1 text-sm font-medium ${
                            checked
                              ? "line-through text-slate-400"
                              : "text-slate-800 dark:text-slate-200"
                          }`}
                        >
                          {name}
                        </span>
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
                          {quantity} {unit}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Interactive Directions */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                Cooking Directions
              </h2>
              {totalSteps > 0 && (
                <div className="no-print flex items-center gap-3">
                  <div className="w-32 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FF6B35] to-emerald-500 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {doneStepsCount}/{totalSteps} done
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-5">
              {recipe.directions?.length ? (
                recipe.directions.map((dt) => {
                  const isDone = !!completedSteps[dt.stepNumber];
                  return (
                    <div
                      key={dt.stepNumber}
                      className={`rounded-3xl border p-6 transition-all ${
                        isDone
                          ? "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50"
                          : "bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800 shadow-sm"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <button
                          type="button"
                          onClick={() => toggleStep(dt.stepNumber)}
                          title="Mark step complete"
                          className={`mt-0.5 shrink-0 h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm transition-all cursor-pointer ${
                            isDone
                              ? "bg-emerald-500 text-white"
                              : "bg-[#FF6B35]/10 text-[#FF6B35] hover:bg-[#FF6B35] hover:text-white"
                          }`}
                        >
                          {isDone ? <FaCircleCheck size={16} /> : dt.stepNumber}
                        </button>
                        <div className="flex-1 space-y-2.5">
                          <h3
                            className={`text-lg font-bold ${
                              isDone
                                ? "line-through text-slate-400"
                                : "text-slate-900 dark:text-white"
                            }`}
                          >
                            Step {dt.stepNumber}
                            {dt.heading ? `: ${dt.heading}` : ""}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                            {dt.description}
                          </p>

                          {(dt?.stepImage?.url || dt?.stepVideo?.url) && (
                            <div className="pt-2 rounded-2xl overflow-hidden">
                              {dt?.stepImage?.url ? (
                                <img
                                  src={dt.stepImage.url}
                                  alt={`Step ${dt.stepNumber}`}
                                  className="w-full max-h-[380px] object-cover rounded-2xl shadow-sm"
                                />
                              ) : dt?.stepVideo?.url ? (
                                <video
                                  src={dt.stepVideo.url}
                                  controls
                                  className="w-full max-h-[380px] rounded-2xl shadow-sm"
                                />
                              ) : null}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-slate-500 dark:text-slate-400 py-6">
                  No cooking steps provided.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Comments */}
        <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 no-print">
          <CommentsSection
            comments={comments}
            user={user}
            handleAddComment={handleAddComment}
            newCommentText={newCommentText}
            setNewCommentText={setNewCommentText}
            handleLikeComment={handleLikeComment}
            startReply={startReply}
            shownReplies={shownReplies}
            replyingToCommentId={replyingToCommentId}
            toggleMoreMenu={toggleMoreMenu}
            toggleReplies={toggleReplies}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            handleDeleteComment={handleDeleteComment}
          />
        </section>

        {/* Related Recipes */}
        {recommendRecipes?.length > 0 && (
          <section className="mt-20 pt-14 border-t border-slate-200 dark:border-slate-800 no-print">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10">
              You May Like These Too
            </h2>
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
          </section>
        )}
      </article>

      <MailBox />

      {showShareOption && (
        <ShareOptions
          handleShare={handleShare}
          link={shareUrl}
          onClose={() => setShowShareOption(false)}
        />
      )}
    </main>
  );
};

export default RecipeDetails;
