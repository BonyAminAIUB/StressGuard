"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Upload,
  VideoOff,
} from "lucide-react";
import { EmotionClass, EmotionPredictionResponse } from "@/types/mindpulse";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const EMOTION_META: Record<
  EmotionClass,
  { label: string; color: string; bar: string; emoji: string }
> = {
  happy: {
    label: "Happy",
    color: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    emoji: "😊",
  },
  surprised: {
    label: "Surprised",
    color: "text-cyan-600 dark:text-cyan-400",
    bar: "bg-cyan-500",
    emoji: "😮",
  },
  sad: {
    label: "Sad",
    color: "text-blue-600 dark:text-blue-400",
    bar: "bg-blue-500",
    emoji: "😔",
  },
  annoyed: {
    label: "Annoyed",
    color: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
    emoji: "😒",
  },
  angry: {
    label: "Angry",
    color: "text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
    emoji: "😠",
  },
};

interface TimelineEntry {
  id: number;
  time: string;
  emotion: EmotionClass;
  confidence: number;
  stressLevel: "Low" | "Moderate" | "High";
}

export default function EmotionSection() {
  const [inputMode, setInputMode] = useState<"webcam" | "upload">("webcam");
  const [cameraActive, setCameraActive] = useState(false);
  const [autoScan, setAutoScan] = useState(false);
  const [useTta, setUseTta] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<EmotionPredictionResponse | null>(null);
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);

  const stopCamera = useCallback(() => {
    setAutoScan(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const startCamera = async () => {
    setErrorMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch {
      setErrorMsg(
        "Unable to access webcam. Please allow camera permission in your browser or switch to Upload Image."
      );
    }
  };

  const sendBlobForPrediction = useCallback(
    async (blob: Blob, filename: string) => {
      if (inFlightRef.current) return;
      inFlightRef.current = true;
      setLoading(true);
      setErrorMsg(null);
      try {
        const form = new FormData();
        form.append("file", blob, filename);
        form.append("tta", String(useTta));

        const res = await fetch(`${API_URL}/api/emotion/predict`, {
          method: "POST",
          body: form,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.detail || `Server error (${res.status})`);
        }

        const data: EmotionPredictionResponse = await res.json();
        setResult(data);

        if (data.face_detected && data.emotion && data.confidence && data.stress_level) {
          setTimeline((prev) => [
            {
              id: Date.now(),
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              }),
              emotion: data.emotion!,
              confidence: data.confidence!,
              stressLevel: data.stress_level!,
            },
            ...prev.slice(0, 9),
          ]);
        }
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "Could not reach backend API. Make sure the StressGuard server is running on port 8000."
        );
      } finally {
        inFlightRef.current = false;
        setLoading(false);
      }
    },
    [useTta]
  );

  const captureAndScan = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.videoWidth === 0) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          sendBlobForPrediction(blob, "webcam_frame.jpg");
        }
      },
      "image/jpeg",
      0.92
    );
  }, [sendBlobForPrediction]);

  useEffect(() => {
    if (!autoScan || !cameraActive) return;
    const timer = setInterval(() => {
      captureAndScan();
    }, 1100);
    return () => clearInterval(timer);
  }, [autoScan, cameraActive, captureAndScan]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    sendBlobForPrediction(file, file.name);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Emotion &amp; Stress Screening
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Scan a live webcam frame or upload a portrait to detect workplace stress indicators.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setInputMode("webcam")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              inputMode === "webcam"
                ? "bg-teal-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <Camera className="h-4 w-4" />
            Live Webcam
          </button>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setInputMode("upload");
            }}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              inputMode === "upload"
                ? "bg-teal-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <Upload className="h-4 w-4" />
            Upload Image
          </button>
        </div>
      </div>

      {/* Clear User Guidelines Brief */}
      <div className="flex items-start gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/70 p-4 text-xs text-teal-900 dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
        <div className="space-y-1">
          <p className="font-bold">How to Scan &amp; Input Guidelines</p>
          <p className="leading-relaxed text-teal-800 dark:text-teal-200">
            Position <strong>one clear, front-facing human face</strong> in good lighting (or upload
            a JPG, PNG, WEBP, or HEIC portrait). StressGuard&apos;s face-only guard automatically
            rejects non-face objects, landscapes, or covered faces, and never stores your photo on
            disk.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Camera / Upload Input */}
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          {inputMode === "webcam" ? (
            <>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`h-full w-full object-cover ${cameraActive ? "block" : "hidden"}`}
                />
                {!cameraActive && (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">
                    <VideoOff className="h-10 w-10 text-slate-500" />
                    <p className="text-sm">Camera is off. Click Start Camera to begin.</p>
                  </div>
                )}
                {autoScan && cameraActive && (
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 px-3 py-1 text-xs font-semibold text-white">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    Live Auto-Scan Active
                  </div>
                )}
              </div>
              <canvas ref={canvasRef} className="hidden" />

              <div className="flex flex-wrap items-center gap-2.5">
                {!cameraActive ? (
                  <button
                    type="button"
                    onClick={startCamera}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
                  >
                    <Camera className="h-4 w-4" />
                    Start Camera
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={captureAndScan}
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500 disabled:opacity-50"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Camera className="h-4 w-4" />
                      )}
                      Scan Once
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoScan((v) => !v)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        autoScan
                          ? "bg-amber-500 text-white hover:bg-amber-600"
                          : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {autoScan ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {autoScan ? "Pause Auto-Scan" : "Auto-Scan (1s)"}
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300"
                    >
                      Stop
                    </button>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center transition hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800/50"
              >
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Uploaded preview"
                    className="h-full w-full rounded-lg object-contain"
                  />
                ) : (
                  <div className="space-y-2">
                    <Upload className="mx-auto h-10 w-10 text-teal-600 dark:text-teal-400" />
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Click to upload a face photo (JPG, PNG, WEBP, HEIC)
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Only clear human faces are accepted for emotion screening.
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.heic,.heif"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                Select &amp; Scan Photo
              </button>
            </>
          )}

          {/* High Precision Mode Toggle */}
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/50">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              High-Precision Mode (Multi-View Averaging)
            </span>
            <input
              type="checkbox"
              checked={useTta}
              onChange={(e) => setUseTta(e.target.checked)}
              className="h-4 w-4 accent-teal-600"
            />
          </label>

          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Right: Validation Status + Emotion Result */}
        <div className="space-y-4 lg:col-span-6">
          {/* Strict Face Validation Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Step 1 — Face-Only Input Validation
            </h3>

            {!result ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Scan via webcam or upload a photo to verify human face presence before screening.
              </p>
            ) : result.face_detected ? (
              <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/50">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                      Face Validated ({(result.validation.confidence * 100).toFixed(1)}%)
                    </p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400">
                      Aligned &amp; ready • {result.inference_ms} ms
                    </p>
                  </div>
                </div>
                {result.aligned_face_preview && (
                  <div className="text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.aligned_face_preview}
                      alt="Aligned face crop"
                      className="h-14 w-14 rounded-lg border border-emerald-300 object-cover dark:border-emerald-700"
                    />
                    <span className="mt-0.5 block text-[10px] text-emerald-700 dark:text-emerald-400">
                      Aligned Face
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-3 flex items-start gap-3 rounded-xl border border-rose-300 bg-rose-50 p-4 dark:border-rose-800 dark:bg-rose-950/60">
                <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-400" />
                <div>
                  <p className="text-sm font-bold text-rose-800 dark:text-rose-300">
                    Input Rejected — No Human Face Detected
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-rose-700 dark:text-rose-300">
                    {result.validation.reason}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Emotion & Stress Output Card */}
          {result?.face_detected && result.emotion && result.probabilities && (
            <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Step 2 — Emotion &amp; Stress Assessment
                  </p>
                  <div className="mt-1 flex items-center gap-2.5">
                    <span className="text-3xl">{EMOTION_META[result.emotion].emoji}</span>
                    <span
                      className={`text-2xl font-extrabold capitalize ${EMOTION_META[result.emotion].color}`}
                    >
                      {result.emotion}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {((result.confidence || 0) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Stress Risk Pill */}
                <div
                  className={`rounded-xl border px-3.5 py-2 text-right ${
                    result.stress_level === "High"
                      ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300"
                      : result.stress_level === "Moderate"
                      ? "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/60 dark:text-amber-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase">Stress Risk</p>
                  <p className="text-base font-extrabold">
                    {result.stress_level} ({((result.stress_score || 0) * 100).toFixed(0)}%)
                  </p>
                </div>
              </div>

              {/* 5-Class Probabilities */}
              <div className="space-y-2.5">
                {(Object.keys(EMOTION_META) as EmotionClass[]).map((cls) => {
                  const pct = (result.probabilities?.[cls] ?? 0) * 100;
                  return (
                    <div key={cls} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="capitalize text-slate-700 dark:text-slate-300">
                          {EMOTION_META[cls].emoji} {cls}
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${EMOTION_META[cls].bar}`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{result.alert}</span>
              </div>
            </div>
          )}

          {/* Live Session Timeline */}
          {timeline.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  Recent Scan Timeline
                </h3>
                <button
                  type="button"
                  onClick={() => setTimeline([])}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Clear
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {timeline.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60"
                  >
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {item.time}
                    </span>
                    <span className={`font-semibold capitalize ${EMOTION_META[item.emotion].color}`}>
                      {EMOTION_META[item.emotion].emoji} {item.emotion} (
                      {(item.confidence * 100).toFixed(0)}%)
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 font-medium text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                      {item.stressLevel} Stress
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
