export interface IshikawaCause {
  id: string;
  text: string;
  addressedByProject: boolean;
  mitigation: string;
}

export interface IshikawaBranch {
  id: string;
  title: string;
  isUpperBranch: boolean;
  causes: IshikawaCause[];
}

export const ISHIKAWA_BRANCHES: IshikawaBranch[] = [
  {
    id: "environment",
    title: "Environment",
    isUpperBranch: true,
    causes: [
      {
        id: "env_1",
        text: "Noise, poor ergonomics, and lighting fatigue",
        addressedByProject: false,
        mitigation: "Provide ergonomic workstation standards and ambient noise control.",
      },
      {
        id: "env_2",
        text: "Unsafe or high-interrupt open-office layout",
        addressedByProject: false,
        mitigation: "Designate focus zones and quiet blocks for deep technical work.",
      },
      {
        id: "env_3",
        text: "Lack of quiet recovery spaces for short breaks",
        addressedByProject: false,
        mitigation: "Introduce dedicated micro-break decompression areas.",
      },
    ],
  },
  {
    id: "workload",
    title: "Workload",
    isUpperBranch: true,
    causes: [
      {
        id: "work_1",
        text: "Excessive workload and unrealistic deadlines",
        addressedByProject: false,
        mitigation: "Balance sprint capacity and realistic milestone pacing.",
      },
      {
        id: "work_2",
        text: "Continuous context-switching without recovery windows",
        addressedByProject: false,
        mitigation: "Batch meetings and protect uninterrupted deep-work blocks.",
      },
      {
        id: "work_3",
        text: "Unnoticed emotional fatigue buildup across shifts",
        addressedByProject: true,
        mitigation:
          "StressGuard detects early negative affect (angry, annoyed, sad) before burnout escalates.",
      },
    ],
  },
  {
    id: "role_clarity",
    title: "Role Clarity",
    isUpperBranch: true,
    causes: [
      {
        id: "role_1",
        text: "Role ambiguity and unclear performance expectations",
        addressedByProject: true,
        mitigation:
          "Multi-modal role profiling clarifies optimal job tracks (Manager, Technical Lead, Field Researcher, Analyst, Customer Support).",
      },
      {
        id: "role_2",
        text: "Personality-job misfit causing chronic disengagement",
        addressedByProject: true,
        mitigation:
          "Aligns self-reported behavioral traits with real-time stress signals to prevent person-job misfit.",
      },
      {
        id: "role_3",
        text: "Conflicting responsibilities across overlapping teams",
        addressedByProject: false,
        mitigation: "Establish clear ownership matrices across cross-functional squads.",
      },
    ],
  },
  {
    id: "relationships",
    title: "Interpersonal Relationships",
    isUpperBranch: false,
    causes: [
      {
        id: "rel_1",
        text: "Lack of managerial or peer support",
        addressedByProject: false,
        mitigation: "Schedule structured 1-on-1 check-ins and peer mentoring.",
      },
      {
        id: "rel_2",
        text: "Communication friction and unresolved team conflict",
        addressedByProject: false,
        mitigation: "Use constructive feedback protocols and transparent escalation paths.",
      },
      {
        id: "rel_3",
        text: "Low psychological safety to voice burnout concerns",
        addressedByProject: false,
        mitigation: "Normalize confidential well-being check-ins without punitive tracking.",
      },
    ],
  },
  {
    id: "rewards",
    title: "Rewards / Recognition",
    isUpperBranch: false,
    causes: [
      {
        id: "rew_1",
        text: "Insufficient recognition for sustained effort",
        addressedByProject: false,
        mitigation: "Implement transparent peer and leadership appreciation cadences.",
      },
      {
        id: "rew_2",
        text: "Perceived unfairness in promotion or role progression",
        addressedByProject: false,
        mitigation: "Publish objective competency rubrics for every career level.",
      },
      {
        id: "rew_3",
        text: "Mismatch between personal career goals and role track",
        addressedByProject: true,
        mitigation:
          "Job Role Intelligence maps individual strengths (Leadership, Travel, Academic, Social, Teamwork) to fitting tracks.",
      },
    ],
  },
  {
    id: "individual",
    title: "Individual Factors",
    isUpperBranch: false,
    causes: [
      {
        id: "ind_1",
        text: "Personality-job misfit with core strengths & traits",
        addressedByProject: true,
        mitigation:
          "Multi-modal optimization recommends roles tailored to individual strengths and emotional resilience.",
      },
      {
        id: "ind_2",
        text: "Delayed self-awareness of rising stress & irritation",
        addressedByProject: true,
        mitigation:
          "Real-time webcam and photo emotion scanning provides immediate early-warning feedback.",
      },
      {
        id: "ind_3",
        text: "Work-life boundary erosion and sleep debt",
        addressedByProject: false,
        mitigation: "Encourage strict after-hours disconnect policies and recovery habits.",
      },
    ],
  },
];
