"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  GitBranch,
  HeartPulse,
  Lock,
  Rocket,
  ScanFace,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FUTURE_ROADMAP, HOME_MODULES } from "@/data/homeModules";
import { NavTab } from "@/types/mindpulse";

interface HomeSectionProps {
  onNavigate: (tab: NavTab) => void;
}

const VALUE_PILLARS = [
  {
    icon: <HeartPulse className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
    title: "Early Burnout Prevention",
    desc: "Spots rising irritation, sadness, and anger early so individuals can recover before chronic burnout sets in.",
  },
  {
    icon: <Lock className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
    title: "Privacy-First Face Guard",
    desc: "Validates human face presence strictly in memory and discards frames immediately—no photos are saved.",
  },
  {
    icon: <Compass className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
    title: "Better Role-Fit Alignment",
    desc: "Matches personal traits and stress resilience to the right job track to eliminate personality-job misfit.",
  },
  {
    icon: <GitBranch className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
    title: "Root-Cause Clarity",
    desc: "Maps organizational stress triggers across six structured Ishikawa branches with practical mitigations.",
  },
];

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleModule = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-teal-950 to-indigo-950 p-7 text-white shadow-xl sm:p-11 dark:border-slate-800">
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-200 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-teal-300" />
            Proactive Workplace Well-Being &amp; Role Intelligence
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Prevent Workplace Stress Early. Align Every Person to the Right Role.
          </h1>

          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            StressGuard helps individuals and teams detect early emotional fatigue through facial
            screening, understand systemic workplace stressors, and discover job roles that fit
            their natural strengths.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate("emotion")}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:bg-teal-400"
            >
              <ScanFace className="h-4 w-4" />
              Start Emotion Scan
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("job-role")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Briefcase className="h-4 w-4" />
              Explore Job Role Fit
            </button>
          </div>
        </div>

        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-16 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
      </section>

      {/* Why StressGuard Matters (Value Pillars) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            Why StressGuard?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Designed to shift workplace wellness from reactive crisis response to early,
            data-informed prevention.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-700"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                {item.icon}
              </div>
              <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Expandable "Title + More" Platform Modules */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Core Platform Capabilities
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Select <span className="font-semibold text-teal-600 dark:text-teal-400">More</span>{" "}
              on any module to read how StressGuard works and what benefits it delivers.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Privacy-Preserving &amp; Validated Input
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {HOME_MODULES.map((mod) => {
            const isOpen = expandedId === mod.id;
            return (
              <div
                key={mod.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition dark:bg-slate-900 ${
                  isOpen
                    ? "border-teal-500 ring-1 ring-teal-500/30 dark:border-teal-500"
                    : "border-slate-200/80 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                }`}
              >
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                    {mod.badge}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{mod.summary}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {mod.benefits.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-900/60"
                  >
                    {isOpen ? (
                      <>
                        Hide <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        More <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-4 space-y-2.5 rounded-xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    {mod.details.map((para, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {mod.benefits.map((b) => (
                        <span
                          key={b}
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Future Improvements / Roadmap */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Rocket className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            Future Improvements &amp; Roadmap
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FUTURE_ROADMAP.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="inline-block rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                {item.tag}
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
