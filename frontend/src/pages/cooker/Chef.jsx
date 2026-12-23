import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiBookOpen,
  FiEye,
  FiHeart,
  FiShare2,
  FiTrash2,
  FiPlusCircle,
} from "react-icons/fi";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getChart, getDashboard } from "../../features/analyticsSlice";

const Chef = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { deleteRequests = {}, recipes = {}, chart = [] } = useSelector(
    (state) => state.analytics
  );

  useEffect(() => {
    (async () => {
      try {
        await dispatch(getDashboard()).unwrap();
        await dispatch(getChart()).unwrap();
      } catch (err) {
        toast.error(err?.message || "Could not load chef analytics");
      }
    })();
  }, [dispatch]);

  const kpis = [
    {
      label: "Total Recipes",
      value: recipes?.total ?? 0,
      icon: FiBookOpen,
      accent: "bg-orange-100 text-[#FF6B35] dark:bg-orange-950/60",
      to: "/chef/all-recipes",
    },
    {
      label: "Total Views",
      value: recipes?.totalViews ?? 0,
      icon: FiEye,
      accent: "bg-sky-100 text-sky-600 dark:bg-sky-950/60",
      to: "/chef/all-recipes",
    },
    {
      label: "Total Likes",
      value: recipes?.totalLikes ?? 0,
      icon: FiHeart,
      accent: "bg-rose-100 text-rose-600 dark:bg-rose-950/60",
      to: "/chef/all-recipes",
    },
    {
      label: "Total Shares",
      value: recipes?.totalShares ?? 0,
      icon: FiShare2,
      accent: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60",
      to: "/chef/all-recipes",
    },
    {
      label: "Pending Requests",
      value: deleteRequests?.pending ?? 0,
      icon: FiTrash2,
      accent: "bg-amber-100 text-amber-600 dark:bg-amber-950/60",
      to: "/chef/requests",
    },
  ];

  const chartData = Array.isArray(chart)
    ? chart.map((s) => ({
        day: typeof s?._id === "string" ? s._id : (s?._id?.day || s?.day || ""),
        recipes: s?.recipes || 0,
        views: s?.views || 0,
        likes: s?.likes || 0,
      }))
    : [];

  return (
    <section className="max-w-7xl mx-auto space-y-8">
      {/* Greeting Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
            Chef Dashboard
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">
            Welcome back, {user?.fullName?.split(" ")[0] || user?.username || "Chef"}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor your published dishes, audience engagement, and pending requests.
          </p>
        </div>

        <Link
          to="/chef/recipe/add"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FF6B35] hover:bg-[#E85A27] text-white text-sm font-semibold shadow-lg shadow-[#FF6B35]/25 transition-all"
        >
          <FiPlusCircle size={18} /> Publish New Recipe
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {kpis.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all space-y-3"
          >
            <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${item.accent}`}>
              <item.icon size={20} />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {item.value}
              </p>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                {item.label}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Analytics Chart */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold">
              Last 7 Days Engagement
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Daily trend across recipes published, views, and likes
            </p>
          </div>
        </div>

        {chartData.length > 0 ? (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="gradViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradLikes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="#0ea5e9"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#gradViews)"
                  name="Views"
                />
                <Area
                  type="monotone"
                  dataKey="likes"
                  stroke="#FF6B35"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#gradLikes)"
                  name="Likes"
                />
                <Area
                  type="monotone"
                  dataKey="recipes"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={0.1}
                  fill="#10b981"
                  name="Recipes"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-60 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 text-sm">
            <p className="font-medium">No activity data recorded in the past 7 days.</p>
            <p className="text-xs mt-1">Publish or share a recipe to start tracking analytics.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Chef;
