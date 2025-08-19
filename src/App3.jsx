import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Player from "./Player";
import About from "./About";
import Login from "./Login";
import Signup from "./Signup";
import ProtectedRoute from "./ProtectedRoute";
import NotFound from "./NotFound";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Navbar */}
      <nav className="w-full bg-black py-4 flex justify-between px-6 items-center">
        <h1 className="font-bold text-xl">Music Player</h1>
        <div className="space-x-6 flex items-center">
          <Link
            to="/"
            className={`hover:font-bold ${
              location.pathname === "/" ? "font-bold border-b-2 border-white" : ""
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`hover:font-bold ${
              location.pathname === "/about" ? "font-bold border-b-2 border-white" : ""
            }`}
          >
            About
          </Link>

          {user ? (
            <>
              <span className="text-green-400">
                Hi, {user.displayName || user.email}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`hover:font-bold ${
                  location.pathname === "/login"
                    ? "font-bold border-b-2 border-white"
                    : ""
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className={`hover:font-bold ${
                  location.pathname === "/signup"
                    ? "font-bold border-b-2 border-white"
                    : ""
                }`}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Player />
            </ProtectedRoute>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
