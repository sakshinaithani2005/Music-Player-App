import React from "react";
import { auth } from "./firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { Link } from "react-router-dom";

export default function About() {
  const [user] = useAuthState(auth);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <h1 className="text-4xl font-bold mb-4">About Our Music Player</h1>
      <p className="text-lg text-gray-300 max-w-2xl">
        This is a modern music player app built with React, Tailwind CSS, and Firebase. 
        It allows you to play your favorite songs with a clean, minimal UI.  
      </p>

      {user ? (
        <p className="mt-6 text-green-400 text-lg font-semibold">
          🎶 Welcome back {user.displayName || user.email}!  
          Enjoy your music anytime, anywhere.
        </p>
      ) : (
        <p className="mt-6 text-red-400 text-lg font-semibold">
          🚀 You are not logged in.{" "}
          <Link to="/login" className="underline text-red-300 hover:text-red-200">
            Login
          </Link>{" "}
          to enjoy music playback.
        </p>
      )}
    </div>
  );
}
