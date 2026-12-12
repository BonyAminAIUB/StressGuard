export interface HomeModuleItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  details: string[];
  benefits: string[];
}

export interface RoadmapItem {
  title: string;
  description: string;
  tag: string;
}

export const HOME_MODULES: HomeModuleItem[] = [
  {
    id: "emotion-screening",
    badge: "Early Detection",
    title: "Real-Time Facial Stress & Emotion Screening",
    summary:
      "Identifies early emotional strain from facial expressions before workplace fatigue escalates into burnout.",
    details: [
      "Employees often push through chronic frustration, sadness, or anger without noticing the buildup until productivity and well-being drop.",
      "StressGuard analyzes five key emotional states—happy, surprised, sad, annoyed, and angry—through either a live webcam feed or an uploaded photo.",
      "When negative affect rises, the platform surfaces an immediate Low, Moderate, or High stress risk alert so individuals can take timely recovery breaks.",
    ],
    benefits: [
      "Proactive burnout prevention",
      "Works via webcam or photo upload",
      "Instant stress risk feedback",
    ],
  },
  {
    id: "face-validation",
    badge: "Input Integrity & Privacy",
    title: "Strict Face-Only Validation & In-Memory Processing",
    summary:
      "Automatically blocks non-face objects, blank frames, and low-quality inputs while keeping all image processing private.",
    details: [
      "Every camera frame or uploaded image is verified by a dedicated face-detection guard before any emotion analysis runs.",
      "Non-face photos (objects, landscapes, documents, or obscured faces) are rejected immediately with clear guidance, preventing false or misleading results.",
      "Images are processed strictly in memory and are never written to disk or stored permanently.",
    ],
    benefits: [
      "Blocks invalid non-face inputs",
      "Automatic face alignment",
      "Zero image storage on disk",
    ],
  },
  {
    id: "job-role",
    badge: "Role Alignment",
    title: "Multi-Modal Job Role Optimization",
    summary:
      "Matches personal strengths and stress resilience with the most suitable workplace role to reduce person-job misfit.",
    details: [
      "Research shows that placing individuals in roles that clash with their natural traits is one of the leading drivers of long-term workplace stress.",
      "StressGuard evaluates five core behavioral traits—Academic & Analytical Skills, Travel Interest, Leadership, Social Skills, and Teamwork—alongside optional facial stress context.",
      "It ranks suitability across five key roles (Manager, Technical Lead, Field Researcher, Analyst, and Customer Support) and suggests lower-strain alternatives when elevated stress is detected.",
    ],
    benefits: [
      "Reduces personality-job misfit",
      "Supports traits + face fusion",
      "Clear ranked role guidance",
    ],
  },
  {
    id: "root-causes",
    badge: "Systemic Clarity",
    title: "Root Cause Analysis (Ishikawa Framework)",
    summary:
      "Organizes workplace stressors into six structured categories so teams can address organizational causes, not just symptoms.",
    details: [
      "Stress is rarely caused by a single factor; it stems from overlapping pressures across environment, workload, role clarity, relationships, rewards, and individual habits.",
      "The interactive Fishbone (Ishikawa) explorer highlights which root causes are directly mitigated by StressGuard and offers practical organizational mitigations for every category.",
    ],
    benefits: [
      "6-branch Fishbone visualization",
      "Filterable mitigation tips",
      "Highlights AI-addressed triggers",
    ],
  },
];

export const FUTURE_ROADMAP: RoadmapItem[] = [
  {
    tag: "Analytics",
    title: "Longitudinal Wellness Trends",
    description:
      "Track anonymized daily and weekly stress trajectories to spot recurring high-pressure cycles early.",
  },
  {
    tag: "Hardware",
    title: "Wearable & HRV Integration",
    description:
      "Combine facial screening with heart-rate variability and sleep metrics from smartwatches for deeper stress insights.",
  },
  {
    tag: "Enterprise",
    title: "Team-Level Burnout Heatmaps",
    description:
      "Opt-in, privacy-preserving department dashboards to help managers rebalance workloads fairly.",
  },
  {
    tag: "Mobile",
    title: "Cross-Platform Edge App",
    description:
      "Lightweight on-device inference for mobile and desktop companions with offline check-in support.",
  },
];
