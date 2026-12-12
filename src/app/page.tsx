"use client";

import React, { useEffect, useState } from "react";
import CausesSection from "@/components/CausesSection";
import EmotionSection from "@/components/EmotionSection";
import Footer from "@/components/Footer";
import HomeSection from "@/components/HomeSection";
import JobRoleSection from "@/components/JobRoleSection";
import Navbar from "@/components/Navbar";
import { HealthStatus, NavTab } from "@/types/mindpulse";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Page() {
  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("mindpulse-theme");
    const prefersDark =
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDarkMode(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("mindpulse-theme", next ? "dark" : "light");
      return next;
    });
  };

  useEffect(() => {
    let mounted = true;
    const checkHealth = async () => {
      try {
        const res = await fetch(`${API_URL}/health`, { cache: "no-store" });
        if (!res.ok) throw new Error("offline");
        const data: HealthStatus = await res.json();
        if (mounted) setHealth(data);
      } catch {
        if (mounted) setHealth(null);
      }
    };
    checkHealth();
    const timer = setInterval(checkHealth, 15000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        health={health}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {activeTab === "home" && <HomeSection onNavigate={setActiveTab} />}
        {activeTab === "emotion" && <EmotionSection />}
        {activeTab === "job-role" && <JobRoleSection />}
        {activeTab === "causes" && <CausesSection />}
      </main>

      <Footer />
    </div>
  );
}
