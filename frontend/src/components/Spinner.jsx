const Spinner = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 w-full col-span-full">
    <div className="w-11 h-11 rounded-full border-4 border-[#FF6B35]/20 border-t-[#FF6B35] animate-spin" />
    {label && (
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {label}
      </span>
    )}
  </div>
);

export const RecipeCardSkeleton = () => (
  <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 shadow-sm">
    <div className="aspect-[5/3] w-full rounded-2xl skeleton" />
    <div className="p-2 mt-3 space-y-3">
      <div className="h-5 w-4/5 rounded-lg skeleton" />
      <div className="h-4 w-1/2 rounded-lg skeleton" />
      <div className="flex gap-3 pt-1">
        <div className="h-6 w-20 rounded-full skeleton" />
        <div className="h-6 w-20 rounded-full skeleton" />
      </div>
    </div>
  </div>
);

export const CategoryCardSkeleton = () => (
  <div className="flex flex-col items-center gap-3 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full skeleton" />
    <div className="h-4 w-24 rounded-lg skeleton" />
  </div>
);

export default Spinner;
