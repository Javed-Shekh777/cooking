import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllRequests } from "../../features/adminSlice";

const statusStyle = {
  APPROVED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  REJECTED: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
  PENDING: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
};

const ChefRequests = () => {
  const dispatch = useDispatch();
  const { requests = [] } = useSelector((s) => s.admin);

  useEffect(() => {
    dispatch(getAllRequests());
  }, [dispatch]);

  return (
    <section className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">My Requests</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Track the approval status of your deletion and moderation requests.
        </p>
      </div>

      <div className="space-y-3">
        {requests.length > 0 ? (
          requests.map((req) => (
            <div
              key={req._id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold uppercase tracking-wider">
                  {req.itemType}
                </span>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {req.reason || "No reason specified."}
                </p>
              </div>

              <span
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold ${
                  statusStyle[req.status] || statusStyle.PENDING
                }`}
              >
                {req.status}
              </span>
            </div>
          ))
        ) : (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-sm text-slate-500">
            You haven&apos;t submitted any requests yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default ChefRequests;
