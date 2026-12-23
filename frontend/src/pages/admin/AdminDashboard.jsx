import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiUsers,
  FiBookOpen,
  FiGrid,
  FiInbox,
  FiClock,
  FiXCircle,
  FiArrowRight,
} from "react-icons/fi";
import { PiChefHatFill } from "react-icons/pi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { getAdminDashboard } from "../../features/adminSlice";

const PIE_COLORS = ["#10b981", "#f59e0b", "#ef4444"];

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { dashboard } = useSelector((state) => state.admin);

  useEffect(() => {
    (async () => {
      try {
        await dispatch(getAdminDashboard()).unwrap();
      } catch (err) {
        toast.error(err?.message || "Failed to load dashboard stats");
      }
    })();
  }, [dispatch]);

  const kpis = [
    {
      label: "Total Users",
      value: dashboard?.users?.total ?? 0,
      icon: FiUsers,
      accent: "bg-sky-100 text-sky-600 dark:bg-sky-950/60",
      to: "/admin/users",
    },
    {
      label: "Active Chefs",
      value: dashboard?.users?.chefs ?? 0,
      icon: PiChefHatFill,
      accent: "bg-orange-100 text-[#FF6B35] dark:bg-orange-950/60",
      to: "/admin/users",
    },
    {
      label: "Total Recipes",
      value: dashboard?.recipes?.total ?? 0,
      icon: FiBookOpen,
      accent: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60",
      to: "/admin/recipes",
    },
    {
      label: "Categories",
      value: dashboard?.categories ?? 0,
      icon: FiGrid,
      accent: "bg-violet-100 text-violet-600 dark:bg-violet-950/60",
      to: "/admin/recipes",
    },
    {
      label: "Total Requests",
      value: dashboard?.requests?.total ?? 0,
      icon: FiInbox,
      accent: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
      to: "/admin/requests",
    },
    {
      label: "Pending Review",
      value: dashboard?.requests?.pending ?? 0,
      icon: FiClock,
      accent: "bg-amber-100 text-amber-600 dark:bg-amber-950/60",
      to: "/admin/requests",
    },
    {
      label: "Rejected Requests",
      value: dashboard?.requests?.rejected ?? 0,
      icon: FiXCircle,
      accent: "bg-rose-100 text-rose-600 dark:bg-rose-950/60",
      to: "/admin/requests",
    },
  ];

  const barData = [
    { name: "Users", count: dashboard?.users?.total ?? 0 },
    { name: "Chefs", count: dashboard?.users?.chefs ?? 0 },
    { name: "Recipes", count: dashboard?.recipes?.total ?? 0 },
    { name: "Published", count: dashboard?.recipes?.published ?? 0 },
    { name: "Categories", count: dashboard?.categories ?? 0 },
  ];

  const pieData = [
    { name: "Approved", value: dashboard?.requests?.approved ?? 0 },
    { name: "Pending", value: dashboard?.requests?.pending ?? 0 },
    { name: "Rejected", value: dashboard?.requests?.rejected ?? 0 },
  ].filter((d) => d.value > 0);

  return (
    <section className="max-w-7xl mx-auto space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
          System Overview
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">
          Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Real-time platform metrics, moderation queue, and content overview.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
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

      {/* Charts */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold mb-1">Platform Growth</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Snapshot of accounts, recipes, and categories in MongoDB
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "14px",
                    border: "none",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                  }}
                />
                <Bar dataKey="count" fill="#FF6B35" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm flex flex-col">
          <h2 className="font-display text-xl font-bold mb-1">Request Breakdown</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Moderation status distribution
          </p>
          {pieData.length > 0 ? (
            <div className="h-72 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={88}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((_, idx) => (
                      <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-1 min-h-[200px] flex items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
              No moderation requests yet.
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-3 gap-5">
        {[
          { title: "Review Requests", desc: "Approve or reject chef and deletion requests.", to: "/admin/requests" },
          { title: "Manage Users", desc: "Filter users by role, verify status, or block accounts.", to: "/admin/users" },
          { title: "Inspect Audit Logs", desc: "Track every critical action across the platform.", to: "/admin/auditlog" },
        ].map((card) => (
          <Link
            key={card.title}
            to={card.to}
            className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-6 shadow-sm hover:border-[#FF6B35] transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="text-lg font-bold group-hover:text-[#FF6B35] transition-colors">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{card.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B35]">
              Open <FiArrowRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default AdminDashboard;
