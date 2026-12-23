import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiSearch, FiCheck, FiX } from "react-icons/fi";
import {
  getAllRequests,
  rejectRequest,
  approveRequest,
} from "../../features/adminSlice";

const AdminAllRquests = () => {
  const dispatch = useDispatch();
  const { requests = [] } = useSelector((s) => s.admin);

  const [search, setSearch] = useState("");
  const [itemTypeFilter, setItemTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    dispatch(getAllRequests());
  }, [dispatch]);

  const filteredRequests = requests.filter((req) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      req.requestedBy?.username?.toLowerCase().includes(q) ||
      req.reason?.toLowerCase().includes(q);
    const matchesItemType = itemTypeFilter ? req.itemType === itemTypeFilter : true;
    const matchesStatus = statusFilter ? req.status === statusFilter : true;
    return matchesSearch && matchesItemType && matchesStatus;
  });

  const requestChange = async (id, status, type, approve) => {
    try {
      let res;
      if (status === "REJECTED") {
        res = await dispatch(rejectRequest(id)).unwrap();
      } else if (status === "APPROVED") {
        res = await dispatch(approveRequest({ id, type, approve })).unwrap();
      }
      toast.success(res?.message || "Status updated");
    } catch (error) {
      toast.error(error?.message || "Something went wrong");
    }
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Moderation Requests</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Review chef approvals and soft-delete requests from creators.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by username or reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30"
          />
        </div>

        <select
          value={itemTypeFilter}
          onChange={(e) => setItemTypeFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
        >
          <option value="">All Types</option>
          <option value="RECIPE">Recipe</option>
          <option value="CATEGORY">Category</option>
          <option value="USER">User / Chef</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      <div className="space-y-3">
        {filteredRequests.length > 0 ? (
          filteredRequests.map((req) => (
            <div
              key={req._id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold uppercase tracking-wider">
                    {req.itemType}
                  </span>
                  <span className="text-xs text-slate-400">
                    Requested by{" "}
                    <b className="text-slate-700 dark:text-slate-200">
                      {req.requestedBy?.username || "Unknown"}
                    </b>
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {req.reason || "No reason provided."}
                </p>
              </div>

              {req.status === "PENDING" ? (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      requestChange(req.itemId, "APPROVED", req.itemType, true)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <FiCheck /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => requestChange(req._id, "REJECTED")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <FiX /> Reject
                  </button>
                </div>
              ) : (
                <span
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold ${
                    req.status === "APPROVED"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                  }`}
                >
                  {req.status}
                </span>
              )}
            </div>
          ))
        ) : (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-slate-500">
            No matching requests found.
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminAllRquests;
