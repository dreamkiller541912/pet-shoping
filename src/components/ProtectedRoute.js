// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, children, adminOnly = false, userOnly = false }) {
  if (!user) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== "admin") {
    // Logged in but not admin
    return <Navigate to="/" replace />;
  }

  if (userOnly && user.role !== "user") {
    // Logged in but not a normal user
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
