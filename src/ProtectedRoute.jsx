// src/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "./firebase";
import { useAuthState } from "react-firebase-hooks/auth";

export default function ProtectedRoute({ children }) {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        Loading...
      </div>
    );
  }

  // 🔹 If user not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔹 Otherwise, show the protected page
  return children;
}
