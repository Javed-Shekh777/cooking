import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Spinner from "./Spinner";

const RoleGuard = ({ allowedRoles }) => {
  const { user, authChecked } = useSelector((state) => state.auth);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFBF7] dark:bg-slate-950">
        <Spinner label="Checking permissions..." />
      </div>
    );
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RoleGuard;
