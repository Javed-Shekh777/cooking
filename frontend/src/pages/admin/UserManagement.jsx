import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiSearch, FiCheckCircle, FiXCircle } from "react-icons/fi";
import { getUsers, blockUnblockUser } from "../../features/adminSlice";

const ManageUsers = () => {
  const dispatch = useDispatch();
  const { users = [] } = useSelector((state) => state.admin);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [verifiedFilter, setVerifiedFilter] = useState("");

  useEffect(() => {
    dispatch(getUsers())
      .unwrap()
      .catch((err) => toast.error(err?.message || "Failed to load users"));
  }, [dispatch]);

  const filteredUsers = users.filter((user) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      user.fullName?.toLowerCase().includes(q) ||
      user.username?.toLowerCase().includes(q) ||
      user.email?.toLowerCase().includes(q);
    const matchesRole = roleFilter ? user.role === roleFilter : true;
    const matchesVerified =
      verifiedFilter !== ""
        ? user.isVerified === (verifiedFilter === "true")
        : true;
    return matchesSearch && matchesRole && matchesVerified;
  });

  const handleBlockUnblock = async (id) => {
    try {
      const res = await dispatch(blockUnblockUser(id)).unwrap();
      toast.success(res.message || "User status updated");
    } catch (error) {
      toast.error(error?.message || "Failed to update user");
    }
  };

  const roleBadge = (role) => {
    if (role === "ADMIN") return "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300";
    if (role === "CHEF") return "bg-orange-100 text-[#FF6B35] dark:bg-orange-950/60";
    return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Manage Users</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            View registered accounts, verification status, roles, and access control.
          </p>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold">
          {filteredUsers.length} Users
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, username, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
        >
          <option value="">All Roles</option>
          <option value="USER">User</option>
          <option value="CHEF">Chef</option>
          <option value="ADMIN">Admin</option>
        </select>

        <select
          value={verifiedFilter}
          onChange={(e) => setVerifiedFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
        >
          <option value="">All Verification</option>
          <option value="true">Verified</option>
          <option value="false">Unverified</option>
        </select>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/70 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3.5">User</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Verified</th>
              <th className="px-5 py-3.5">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredUsers.map((user) => (
              <tr key={user._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-[#FF6B35]/15 text-[#FF6B35] font-bold flex items-center justify-center uppercase text-xs shrink-0">
                      {(user.fullName || user.username || "U").slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {user.fullName || user.username}
                      </p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${roleBadge(user.role)}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  {user.isVerified ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                      <FiCheckCircle /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-400 text-xs font-semibold">
                      <FiXCircle /> Pending
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleBlockUnblock(user._id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      user.isBlocked
                        ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300"
                    }`}
                  >
                    {user.isBlocked ? "Unblock User" : "Block User"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-4 md:hidden">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-bold">{user.fullName || user.username}</h3>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${roleBadge(user.role)}`}>
                {user.role}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-500">
                {user.isVerified ? "✅ Verified" : "⏳ Unverified"}
              </span>
              <button
                type="button"
                onClick={() => handleBlockUnblock(user._id)}
                className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                  user.isBlocked
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {user.isBlocked ? "Unblock" : "Block"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ManageUsers;
