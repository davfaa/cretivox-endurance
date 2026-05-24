"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import LoginForm from "./components/LoginForm";

const TOKEN_KEY = "cretivox_endurance_access_token";

const PortfolioContent = dynamic(() => import("./components/PortfolioContent"), {
  loading: () => (
    <main className="flex min-h-screen items-center justify-center bg-[#111111] text-white">
      <div className="h-12 w-12 animate-spin rounded-full border border-white/15 border-t-[#7c3aed]" />
    </main>
  ),
});

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = (accessToken: string) => {
    try {
      window.localStorage.setItem(TOKEN_KEY, accessToken);
    } catch {
      // Continue into the portfolio even when storage is unavailable.
    }

    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    try {
      window.localStorage.removeItem(TOKEN_KEY);
    } catch {
      // The UI state below is the source of truth when storage fails.
    }

    setIsAuthenticated(false);
  };

  return isAuthenticated ? (
    <PortfolioContent onLogout={handleLogout} />
  ) : (
    <LoginForm onLoginSuccess={handleLoginSuccess} />
  );
}
