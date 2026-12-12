import React from "react";
import { Mail, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/80 py-8 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">StressGuard</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              • Workplace Stress Prevention &amp; Role Intelligence
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Developed by{" "}
            <span className="font-semibold text-slate-800 dark:text-slate-200">Md Bony Amin</span>{" "}
            — AIUB CSE Department • Full Stack Developer
          </p>
        </div>

        <div className="flex flex-col items-start gap-1 sm:items-end">
          <a
            href="mailto:mdbonyamin2002@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-400 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-500 dark:hover:text-teal-400"
          >
            <Mail className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            mdbonyamin2002@gmail.com
          </a>
          <p className="text-[11px] text-slate-500 dark:text-slate-500">
            For inquiries, feedback, or collaboration — reach out anytime.
          </p>
        </div>
      </div>
    </footer>
  );
}
