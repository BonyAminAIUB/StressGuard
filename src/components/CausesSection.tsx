"use client";

import React, { useState } from "react";
import { CheckCircle2, Filter, GitBranch } from "lucide-react";
import { ISHIKAWA_BRANCHES } from "@/data/ishikawa";

export default function CausesSection() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>("all");
  const [onlyAddressed, setOnlyAddressed] = useState<boolean>(false);

  const visibleBranches = ISHIKAWA_BRANCHES.filter((b) =>
    selectedBranchId === "all" ? true : b.id === selectedBranchId
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Root Cause Analysis (Ishikawa Diagram)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Systematic 6-branch fishbone taxonomy identifying workplace stress triggers and
            StressGuard-mitigated factors.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <Filter className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
          <input
            type="checkbox"
            checked={onlyAddressed}
            onChange={(e) => setOnlyAddressed(e.target.checked)}
            className="h-4 w-4 accent-teal-600"
          />
          Highlight StressGuard Addressed Only
        </label>
      </div>

      {/* Interactive Fishbone SVG Overview */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <svg
          viewBox="0 0 920 280"
          className="mx-auto h-auto w-full min-w-[680px]"
          role="img"
          aria-label="Ishikawa Fishbone Diagram for Workplace Stress"
        >
          {/* Main Spine */}
          <line
            x1="40"
            y1="140"
            x2="735"
            y2="140"
            stroke="currentColor"
            strokeWidth="3"
            className="text-teal-600 dark:text-teal-400"
          />
          {/* Problem Head */}
          <rect
            x="735"
            y="108"
            width="165"
            height="64"
            rx="12"
            className="fill-teal-600 dark:fill-teal-500"
          />
          <text
            x="817"
            y="136"
            textAnchor="middle"
            className="fill-white text-[13px] font-bold"
          >
            Workplace
          </text>
          <text
            x="817"
            y="155"
            textAnchor="middle"
            className="fill-teal-100 text-[12px] font-semibold"
          >
            Stress
          </text>

          {/* 6 Branches */}
          {[
            { id: "environment", label: "Environment", x: 180, upper: true },
            { id: "workload", label: "Workload", x: 400, upper: true },
            { id: "role_clarity", label: "Role Clarity", x: 620, upper: true },
            { id: "relationships", label: "Relationships", x: 180, upper: false },
            { id: "rewards", label: "Rewards", x: 400, upper: false },
            { id: "individual", label: "Individual", x: 620, upper: false },
          ].map((b) => {
            const active = selectedBranchId === b.id;
            const yEnd = b.upper ? 42 : 238;
            const xTip = b.x - 55;
            return (
              <g
                key={b.id}
                onClick={() => setSelectedBranchId(active ? "all" : b.id)}
                className="cursor-pointer"
              >
                <line
                  x1={b.x}
                  y1={140}
                  x2={xTip}
                  y2={yEnd}
                  strokeWidth={active ? "3.5" : "2"}
                  className={
                    active
                      ? "stroke-emerald-500"
                      : "stroke-slate-400 transition hover:stroke-teal-500 dark:stroke-slate-600"
                  }
                />
                <rect
                  x={xTip - 58}
                  y={b.upper ? 10 : 242}
                  width="116"
                  height="28"
                  rx="8"
                  className={
                    active
                      ? "fill-emerald-600"
                      : "fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700"
                  }
                />
                <text
                  x={xTip}
                  y={b.upper ? 28 : 260}
                  textAnchor="middle"
                  className={`text-[11px] font-semibold ${
                    active ? "fill-white" : "fill-slate-800 dark:fill-slate-200"
                  }`}
                >
                  {b.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedBranchId("all")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedBranchId === "all"
              ? "bg-teal-600 text-white"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          All 6 Categories
        </button>
        {ISHIKAWA_BRANCHES.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setSelectedBranchId(b.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedBranchId === b.id
                ? "bg-teal-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      {/* Cause Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleBranches.map((branch) => {
          const causes = onlyAddressed
            ? branch.causes.filter((c) => c.addressedByProject)
            : branch.causes;
          if (causes.length === 0) return null;

          return (
            <div
              key={branch.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <GitBranch className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {branch.title}
                </h3>
              </div>

              <div className="mt-3 space-y-3">
                {causes.map((cause) => (
                  <div
                    key={cause.id}
                    className={`rounded-xl border p-3.5 ${
                      cause.addressedByProject
                        ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30"
                        : "border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {cause.text}
                      </p>
                      {cause.addressedByProject && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          <CheckCircle2 className="h-3 w-3" />
                          StressGuard
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {cause.mitigation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
