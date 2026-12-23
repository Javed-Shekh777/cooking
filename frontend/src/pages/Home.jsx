import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiArrowRight,
  FiSearch,
  FiClock,
  FiShield,
  FiUsers,
  FiBookOpen,
} from "react-icons/fi";
import { FaStar, FaFire } from "react-icons/fa6";
import { PiChefHatFill } from "react-icons/pi";

import RecipieCard from "../components/RecipieCard";
import MailBox from "../components/MailBox";
import {
  CategoryCardSkeleton,
  RecipeCardSkeleton,
} from "../components/Spinner";
import { fetchRecommendations } from "../features/recipeSlice";
import { getCategories } from "../features/categorySlice";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const { loading: recipeLoading, recommendRecipes = [] } = useSelector(
    (state) => state.recipe
  );
  const { loading: catLoading, categories = [] } = useSelector(
    (state) => state.category
  );

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await dispatch(getCategories()).unwrap();
        if (mounted) {
          dispatch(fetchRecommendations({ categoryId: null, limit: 8 }));
        }
      } catch (err) {
        toast.error(err?.message || "Failed to load homepage data");
      }
    })();
    return () => {
      mounted = false;
    };
  }, [dispatch]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/recipes?q=${encodeURIComponent(q)}` : "/recipes");
  };

  const features = [
    {
      icon: FiBookOpen,
      title: "Step-by-Step Guides",
      desc: "Rich recipes with prep timers, ingredient checklists, and nutrition breakdowns.",
      color: "bg-orange-100 text-[#FF6B35] dark:bg-orange-950/50",
    },
    {
      icon: PiChefHatFill,
      title: "Dedicated Chef Studio",
      desc: "Verified chefs can publish, edit, tag, and track engagement analytics in real time.",
      color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50",
    },
    {
      icon: FiShield,
      title: "Admin Moderation & RBAC",
      desc: "Role-based access control, soft-delete approvals, user management, and full audit logs.",
      color: "bg-sky-100 text-sky-600 dark:bg-sky-950/50",
    },
    {
      icon: FiUsers,
      title: "Interactive Community",
      desc: "Like, save, rate recipes, and engage with nested threaded comments and replies.",
      color: "bg-violet-100 text-violet-600 dark:bg-violet-950/50",
    },
  ];

  return (
    <main className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-[#FF6B35]/15 via-amber-200/20 to-transparent blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-[#FF6B35]/20 shadow-sm text-xs font-bold uppercase tracking-wider text-[#FF6B35]">
                <FaFire size={12} /> Full-Stack MERN Recipe Platform
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                Cook Smarter,{" "}
                <span className="text-[#FF6B35] italic">Share Better</span>{" "}
                Every Single Day
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Explore curated recipes with accurate nutrition facts,
                interactive cooking steps, chef analytics, and a vibrant
                community of home cooks and culinary creators.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="flex items-center gap-2 p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-none max-w-lg"
              >
                <FiSearch className="ml-3 text-slate-400 shrink-0" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search paneer, pasta, dessert..."
                  className="flex-1 bg-transparent py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#FF6B35] hover:bg-[#E85A27] text-white text-sm font-semibold transition-all cursor-pointer shrink-0"
                >
                  Search
                </button>
              </form>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/recipes"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-[#FF6B35] dark:hover:bg-[#FF6B35] dark:hover:text-white transition-all shadow-md"
                >
                  Explore Recipes <FiArrowRight />
                </Link>
                <Link
                  to="/sign-up"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all"
                >
                  <PiChefHatFill size={17} /> Join as a Chef
                </Link>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 dark:border-slate-800 max-w-md">
                <div>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {recommendRecipes.length > 0 ? `${recommendRecipes.length}+` : "50+"}
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Curated Recipes
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {categories.length > 0 ? categories.length : "6+"}
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Food Categories
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    3 Roles
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    User · Chef · Admin
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right visual collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-slate-200 dark:bg-slate-800">
                    <img
                      src="/reciepies/resp1.jpg"
                      alt="Signature gourmet burger"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-lg border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center shrink-0">
                      <FaStar size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        4.9 Avg Rating
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Verified community reviews
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-lg border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center shrink-0">
                      <FiClock size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        30 Min Meals
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Quick weeknight ideas
                      </p>
                    </div>
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-slate-200 dark:bg-slate-800">
                    <img
                      src="/reciepies/resp2.jpg"
                      alt="Roasted lime salmon"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35] mb-1">
              Browse by Craving
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Popular Categories
            </h2>
          </div>
          <Link
            to="/all-category"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all"
          >
            View All <FiArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {catLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <CategoryCardSkeleton key={i} />
            ))
          ) : categories?.length > 0 ? (
            categories.slice(0, 10).map((cat) => (
              <Link
                key={cat._id}
                to={`/category/${cat._id}`}
                className="group flex flex-col items-center text-center gap-4 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ring-[#FF6B35]/10 group-hover:ring-[#FF6B35]/30 transition-all shadow-md bg-slate-100 dark:bg-slate-800">
                  <img
                    src={cat?.categoryImage?.url || "/category/image 20.jpg"}
                    alt={cat.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/category/image 20.jpg";
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-[#FF6B35] transition-colors">
                    {cat.icon && <span className="mr-1.5">{cat.icon}</span>}
                    {cat.name}
                  </h3>
                  {typeof cat.count === "number" && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cat.count} {cat.count === 1 ? "recipe" : "recipes"}
                    </p>
                  )}
                </div>
              </Link>
            ))
          ) : (
            <p className="text-center col-span-full text-slate-500 dark:text-slate-400 py-8">
              No categories available right now. Check back once the backend is connected.
            </p>
          )}
        </div>
      </section>

      {/* FEATURED RECIPES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
            Chef&apos;s Selection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Simple &amp; Tasty Recipes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Handpicked dishes loved by our community — complete with prep times,
            difficulty badges, and nutrition facts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recipeLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))
          ) : recommendRecipes?.length > 0 ? (
            recommendRecipes.slice(0, 8).map((recp) => (
              <RecipieCard
                key={recp._id}
                title={recp.title}
                prepTime={recp.prepTime}
                cookTime={recp.cookTime}
                difficultyLevel={recp.difficultyLevel}
                tags={recp.tags}
                link={`/category/${recp?.categoryId}/recipe/${recp?._id}`}
                imgUrl={recp?.dishImage?.url}
                avgRating={recp?.avgRating}
                showRating={true}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-slate-600 dark:text-slate-300 font-medium">
                Start the backend server to load live recipes from MongoDB.
              </p>
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full bg-[#FF6B35] text-white text-sm font-semibold hover:bg-[#E85A27] transition-colors"
              >
                Go to Recipes Page <FiArrowRight />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* BECOME A CHEF BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-2 gap-10 items-center rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
          <div className="space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold uppercase tracking-wider">
              For Creators
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
              Everyone can be a chef in their own kitchen
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Sign up as a Chef to unlock the dedicated Creator Studio. Publish
              step-by-step recipes with Cloudinary image and video uploads,
              manage categories, and monitor 7-day engagement analytics.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:bg-[#FF6B35] dark:hover:bg-[#FF6B35] dark:hover:text-white transition-all"
              >
                Learn How It Works <FiArrowRight />
              </Link>
              <Link
                to="/sign-up"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all"
              >
                Apply as Chef
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#FFF1EB] to-[#E7F9FD] dark:from-slate-800 dark:to-slate-900 p-4">
            <img
              src="/profile/male-chef.jpg"
              alt="Chef cooking in kitchen"
              className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-md"
            />
          </div>
        </div>
      </section>

      {/* PLATFORM FEATURES (great for college submission demos!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
            Built With Modern Architecture
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Why Cookify Stands Out
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm hover:shadow-lg transition-all space-y-4"
            >
              <div
                className={`h-12 w-12 rounded-2xl flex items-center justify-center ${f.color}`}
              >
                <f.icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {f.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <MailBox />
    </main>
  );
};

export default Home;
