export type NavTab = "home" | "emotion" | "job-role" | "causes";

export type EmotionClass = "angry" | "annoyed" | "happy" | "sad" | "surprised";

export interface HealthStatus {
  status: string;
  device: string;
  emotion_model_loaded: boolean;
  emotion_model_file: string | null;
  emotion_classes: EmotionClass[];
  face_detector: string;
  job_role_model_loaded: boolean;
  job_role_model_file: string | null;
  job_role_classes: string[];
}

export interface FaceValidationInfo {
  valid: boolean;
  detector: string;
  confidence: number;
  bbox?: [number, number, number, number];
  reason: string;
}

export interface EmotionPredictionResponse {
  face_detected: boolean;
  validation: FaceValidationInfo;
  aligned_face_preview?: string;
  emotion?: EmotionClass;
  confidence?: number;
  probabilities?: Record<EmotionClass, number>;
  stress_score?: number;
  stress_level?: "Low" | "Moderate" | "High";
  alert?: string;
  model_arch?: string;
  tta_used?: boolean;
  inference_ms: number;
}

export interface RankedRole {
  role: string;
  score: number;
  description: string;
}

export interface JobRoleResponse {
  face_detected: boolean | null;
  validation?: FaceValidationInfo | null;
  emotion_context?: Partial<EmotionPredictionResponse> | null;
  recommended_role?: string;
  confidence?: number;
  description?: string;
  probabilities?: Record<string, number>;
  ranked_roles?: RankedRole[];
  engine_mode?: string;
  mode_used?: string;
  inference_ms: number;
}
