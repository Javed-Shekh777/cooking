import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  MdPendingActions,
  MdDeleteForever,
  MdCancel,
  MdRestore,
  MdInfoOutline,
} from "react-icons/md";
import { getAuditLogs } from "../../features/adminSlice";

const actionMap = {
  DELETE_REQUESTED: {
    icon: MdPendingActions,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-950/60",
    text: "Delete requested",
  },
  DELETE_APPROVED: {
    icon: MdDeleteForever,
    color: "bg-rose-100 text-rose-600 dark:bg-rose-950/60",
    text: "Deletion approved",
  },
  DELETE_REJECTED: {
    icon: MdCancel,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-950/60",
    text: "Delete request rejected",
  },
  RESTORED: {
    icon: MdRestore,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60",
    text: "Restored",
  },
  RECIPE_CREATED: {
    icon: MdInfoOutline,
    color: "bg-sky-100 text-sky-600 dark:bg-sky-950/60",
    text: "Recipe created",
  },
  RECIPE_UPDATED: {
    icon: MdInfoOutline,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60",
    text: "Recipe updated",
  },
  USER_BLOCKED: {
    icon: MdCancel,
    color: "bg-rose-100 text-rose-600 dark:bg-rose-950/60",
    text: "User blocked",
  },
  USER_UNBLOCKED: {
    icon: MdRestore,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60",
    text: "User unblocked",
  },
};

const AuditLogs = () => {
  const dispatch = useDispatch();
  const { auditLogs = [] } = useSelector((s) => s.admin);
  const [targetFilter, setTargetFilter] = useState("ALL");

  useEffect(() => {
    dispatch(getAuditLogs());
  }, [dispatch]);

  const filtered = auditLogs.filter(
    (log) => targetFilter === "ALL" || log.targetType === targetFilter
  );

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Audit Logs</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Immutable timeline of administrative and creator activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["ALL", "RECIPE", "CATEGORY", "USER"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTargetFilter(t)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                targetFilter === t
                  ? "bg-[#FF6B35] text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No audit logs found for this filter.
          </div>
        ) : (
          filtered.map((log) => {
            const meta = actionMap[log.action] || {
              icon: MdInfoOutline,
              color: "bg-slate-100 text-slate-600 dark:bg-slate-800",
              text: log.action?.replaceAll("_", " ") || "Action performed",
            };
            const Icon = meta.icon;
            const date = log.createdAt
              ? new Date(log.createdAt).toLocaleString()
              : "";

            return (
              <div
                key={log._id}
                className="p-4 sm:p-5 flex items-start sm:items-center gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 ${meta.color}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800 dark:text-slate-200">
                    <b className="capitalize">{meta.text}</b> on{" "}
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">
                      {log.targetType}
                    </span>{" "}
                    by{" "}
                    <b className="text-[#FF6B35]">
                      @{log.performedBy?.username || "system"}
                    </b>
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{date}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default AuditLogs;
