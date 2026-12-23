import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaStar, FaStopwatch } from "react-icons/fa6";
import { PiForkKnifeBold } from "react-icons/pi";

const difficultyStyles = {
  EASY: "bg-emerald-500/90 text-white",
  MEDIUM: "bg-amber-500/90 text-white",
  HARD: "bg-rose-500/90 text-white",
};

const RecipieCard = ({
  link = "#",
  imgUrl,
  isLiked,
  title,
  cookTime,
  prepTime,
  difficultyLevel,
  avgRating,
  showRating = false,
  tags = [],
  likesCount,
}) => {
  const prepText =
    prepTime?.value ? `${prepTime.value} ${prepTime.unit || "min"}` : null;
  const cookText =
    cookTime?.value ? `${cookTime.value} ${cookTime.unit || "min"}` : null;

  return (
    <Link
      to={link}
      className="group flex flex-col h-full rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[5/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={imgUrl || "/reciepies/resp1.jpg"}
          alt={`${title || "Recipe"}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/reciepies/resp1.jpg";
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {difficultyLevel ? (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide shadow-sm backdrop-blur-sm ${
                difficultyStyles[difficultyLevel] || "bg-slate-900/75 text-white"
              }`}
            >
              {difficultyLevel}
            </span>
          ) : (
            <span />
          )}

          <div
            className="h-9 w-9 rounded-full flex items-center justify-center bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm shadow-sm"
            aria-hidden="true"
          >
            <FaHeart
              className={
                isLiked ? "text-rose-500" : "text-slate-300 dark:text-slate-600"
              }
              size={15}
            />
          </div>
        </div>

        {/* Rating pill */}
        {(showRating || avgRating > 0) && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm text-xs font-bold text-slate-800 dark:text-slate-100 shadow-sm">
            <FaStar className="text-amber-400" size={12} />
            <span>{avgRating ? Number(avgRating).toFixed(1) : "New"}</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#FF6B35] transition-colors line-clamp-2">
          {title}
        </h3>

        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tg, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FF6B35]/10 text-[#FF6B35] dark:bg-[#FF6B35]/15"
              >
                #{tg}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            {prepText && (
              <span className="flex items-center gap-1.5">
                <FaStopwatch className="text-[#FF6B35]" size={13} />
                {prepText}
              </span>
            )}
            {cookText && (
              <span className="flex items-center gap-1.5">
                <PiForkKnifeBold className="text-emerald-500" size={13} />
                {cookText}
              </span>
            )}
          </div>
          {typeof likesCount === "number" && (
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <FaHeart className="text-rose-400" size={11} />
              {likesCount}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default RecipieCard;
