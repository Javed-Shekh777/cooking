import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiArrowLeft, FiClock, FiLink2 } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa6";
import MailBox from "../components/MailBox";
import RecipieCard from "../components/RecipieCard";
import { fetchRecommendations } from "../features/recipeSlice";
import { BLOG_ARTICLES } from "../data/articles";

const BlogPost = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { recommendRecipes = [] } = useSelector((s) => s.recipe);

  const article =
    BLOG_ARTICLES.find((a) => a.id === id) || BLOG_ARTICLES[0];

  useEffect(() => {
    dispatch(fetchRecommendations({ limit: 4 }));
  }, [dispatch]);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Article link copied to clipboard!");
  };

  return (
    <main className="min-h-screen">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#FF6B35] transition-colors mb-8"
        >
          <FiArrowLeft /> Back to Blog
        </Link>

        <header className="text-center space-y-5 mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold uppercase tracking-wider">
            {article.category}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2.5">
              <img
                src={article.authorImg}
                alt={article.author}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-[#FF6B35]/20"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {article.author}
              </span>
            </div>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <FiClock size={14} /> {article.readTime}
            </span>
          </div>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <div className="rounded-3xl overflow-hidden shadow-lg mb-12">
          <img
            src={article.coverImg}
            alt={article.title}
            className="w-full max-h-[460px] object-cover"
          />
        </div>

        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-9 space-y-8">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {sec.q}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                  {sec.a}
                </p>
              </section>
            ))}

            <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-200 dark:border-slate-800">
              {article.tags.map((tg) => (
                <span
                  key={tg}
                  className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  #{tg}
                </span>
              ))}
            </div>
          </div>

          <aside className="md:col-span-3">
            <div className="sticky top-24 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Share Article
              </p>
              <div className="flex md:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={copyLink}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#FF6B35] hover:text-white transition-colors cursor-pointer"
                >
                  <FiLink2 /> Copy Link
                </button>
                {[
                  { Icon: FaTwitter, label: "Twitter" },
                  { Icon: FaFacebookF, label: "Facebook" },
                  { Icon: FaInstagram, label: "Instagram" },
                ].map(({ Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={copyLink}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#FF6B35] hover:text-white transition-colors cursor-pointer"
                  >
                    <Icon size={14} /> {label}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      {recommendRecipes.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10">
            Check Out These Recipes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendRecipes.slice(0, 4).map((recp) => (
              <RecipieCard
                key={recp._id}
                title={recp.title}
                prepTime={recp.prepTime}
                cookTime={recp.cookTime}
                difficultyLevel={recp.difficultyLevel}
                link={`/category/${recp?.categoryId}/recipe/${recp?._id}`}
                imgUrl={recp?.dishImage?.url}
                avgRating={recp?.avgRating}
                showRating={true}
              />
            ))}
          </div>
        </section>
      )}

      <MailBox />
    </main>
  );
};

export default BlogPost;
