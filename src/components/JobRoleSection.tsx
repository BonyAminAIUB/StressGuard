"use client";

import React, { useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  Briefcase,
  Loader2,
  ShieldAlert,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { JobRoleResponse } from "@/types/mindpulse";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const TRAIT_FIELDS = [
  {
    key: "AcademicStanding",
    label: "Academic & Analytical Skills",
    hint: "Problem-solving rigor, technical depth, and research aptitude",
  },
  {
    key: "TravelInterest",
    label: "Travel Interest & Field Mobility",
    hint: "Comfort with on-site visits, dynamic environments, and field work",
  },
  {
    key: "Leadership",
    label: "Leadership Tendency",
    hint: "Ownership, decision-making under pressure, and guiding teams",
  },
  {
    key: "SocialSkills",
    label: "Social & Communication Skills",
    hint: "Empathy, stakeholder alignment, and conflict de-escalation",
  },
  {
    key: "Teamwork",
    label: "Teamwork & Collaboration",
    hint: "Cross-functional synergy and peer support",
  },
] as const;

interface ExtendedJobRoleResponse extends JobRoleResponse {
  stress_alert?: boolean;
  alternative_role?: string | null;
}

export default function JobRoleSection() {
  const [traits, setTraits] = useState<Record<string, number>>({
    AcademicStanding: 4,
    TravelInterest: 3,
    Leadership: 4,
    SocialSkills: 3,
    Teamwork: 4,
  });
  const [mode, setMode] = useState<"multimodal" | "traits_only">("multimodal");
  const [faceFile, setFaceFile] = useState<File | null>(null);
  const [facePreview, setFacePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ExtendedJobRoleResponse | null>(null);

  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (facePreview) URL.revokeObjectURL(facePreview);
    setFaceFile(f);
    setFacePreview(URL.createObjectURL(f));
    setResult(null);
  };

  const clearFace = () => {
    if (facePreview) URL.revokeObjectURL(facePreview);
    setFaceFile(null);
    setFacePreview(null);
  };

  const handlePredict = async () => {
    setErrorMsg(null);
    setLoading(true);
    try {
      const form = new FormData();
      form.append("traits", JSON.stringify(traits));
      form.append("mode", mode);
      if (faceFile && mode === "multimodal") {
        form.append("file", faceFile, faceFile.name);
      }

      const res = await fetch(`${API_URL}/api/job-role/predict`, {
        method: "POST",
        body: form,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Server error (${res.status})`);
      }

      const data: ExtendedJobRoleResponse = await res.json();
      setResult(data);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not reach backend API. Make sure the StressGuard server is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Multi-Modal Job Role Optimization
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Rate five core behavioral traits (1–5) and optionally include a face photo to find your
          lowest-stress role match.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Trait Sliders (1-5) & Face Input */}
        <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Assessment Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "multimodal", label: "Multi-Modal (Traits + Face)" },
                { id: "traits_only", label: "Traits Only (1–5)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as typeof mode)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    mode === m.id
                      ? "bg-teal-600 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* 5 Trait Sliders (1-5 scale) */}
          <div className="space-y-4">
            {TRAIT_FIELDS.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {field.label}
                  </span>
                  <span className="rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                    {traits[field.key]} / 5
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={traits[field.key]}
                  onChange={(e) =>
                    setTraits((prev) => ({ ...prev, [field.key]: Number(e.target.value) }))
                  }
                  className="h-2 w-full cursor-pointer accent-teal-600"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{field.hint}</p>
              </div>
            ))}
          </div>

          {/* Optional Face Photo */}
          {mode === "multimodal" && (
            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Face Photo (Optional Stress Check)
                </span>
                {facePreview && (
                  <button
                    type="button"
                    onClick={clearFace}
                    className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
                  >
                    <X className="h-3.5 w-3.5" /> Remove
                  </button>
                )}
              </div>

              <div
                onClick={() => fileRef.current?.click()}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 transition hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800/50"
              >
                {facePreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={facePreview}
                    alt="Face preview"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                    <Upload className="h-5 w-5" />
                  </div>
                )}
                <div className="text-xs">
                  <p className="font-semibold text-slate-700 dark:text-slate-200">
                    {faceFile ? faceFile.name : "Upload a clear face photo for stress-aware matching"}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    Verified by StressGuard&apos;s face-only guard before screening.
                  </p>
                </div>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*,.heic,.heif"
                onChange={handleFilePick}
                className="hidden"
              />
            </div>
          )}

          <button
            type="button"
            onClick={handlePredict}
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Briefcase className="h-4 w-4" />
            )}
            Recommend Optimal Job Role
          </button>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Right: Recommendation Result */}
        <div className="space-y-4 lg:col-span-6">
          {result?.face_detected === false && result.validation && (
            <div className="flex items-start gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-5 dark:border-rose-800 dark:bg-rose-950/60">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-400" />
              <div>
                <p className="text-sm font-bold text-rose-800 dark:text-rose-300">
                  Face Validation Failed
                </p>
                <p className="mt-1 text-xs text-rose-700 dark:text-rose-300">
                  {result.validation.reason}
                </p>
              </div>
            </div>
          )}

          {result?.recommended_role && result.ranked_roles ? (
            <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="rounded-xl bg-gradient-to-br from-slate-900 via-teal-900 to-indigo-900 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-200">
                    <Award className="h-4 w-4" />
                    Best-Fit Role Recommendation
                  </span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
                    {((result.confidence || 0) * 100).toFixed(1)}% Match
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold">{result.recommended_role}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                  {result.description}
                </p>
              </div>

              {/* Multi-Modal Stress Alert & Alternative Role */}
              {result.stress_alert && result.alternative_role && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="font-bold">
                      Elevated Stress Detected ({result.emotion_context?.emotion} •{" "}
                      {((result.emotion_context?.confidence || 0) * 100).toFixed(0)}%)
                    </p>
                    <p className="mt-0.5">
                      Consider lower-strain alternative role:{" "}
                      <strong className="underline">{result.alternative_role}</strong>
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Role Suitability Breakdown
                </p>

                {result.ranked_roles.map((r, idx) => {
                  const pct = r.score * 100;
                  return (
                    <div key={r.role} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-800 dark:text-slate-200">
                          {idx + 1}. {r.role}
                        </span>
                        <span className="text-teal-600 dark:text-teal-400">
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${
                            idx === 0 ? "bg-teal-600" : "bg-slate-400 dark:bg-slate-600"
                          }`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <Sparkles className="h-10 w-10 text-teal-600 dark:text-teal-400" />
              <h3 className="mt-3 text-base font-bold text-slate-800 dark:text-slate-200">
                Ready for Role Optimization
              </h3>
              <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
                Set the 5 behavioral trait sliders (1–5) and optionally attach a face photo to
                compute your optimal role fit.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
