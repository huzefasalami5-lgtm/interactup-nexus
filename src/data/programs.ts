export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: "Speaking & Fluency" | "Immersion" | "Casing & Strategy" | "Community & Wellness";
  audience: string;
  duration: string;
  format: string;
  highlight: string;
  description: string;
  outcomes: string[];
  mentorNote?: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: "university-immersion",
    slug: "university-immersion",
    title: "University Immersion Program (New Delhi)",
    category: "Immersion",
    audience: "Colleges, Deans, IQAC & Student Delegations",
    duration: "2 to 7 Days (Modular)",
    format: "In-Person · New Delhi Circuit",
    highlight: "Flagship Institutional Program",
    description:
      "A customizable experiential immersion in New Delhi combining live market challenges, strategic business simulations, behavioral observations, corporate visits, and metropolitan leadership exposure.",
    outcomes: [
      "Day-by-day modular agenda tailored to Management, Engineering, Law, or Liberal Arts",
      "Real-time behavioral & communication feedback from industry evaluators",
      "Spotlight Arena stage showcase & institutional certification",
    ],
  },
  {
    id: "fluency-cohorts",
    slug: "fluency-cohorts",
    title: "Certified Fluency & Stage Confidence Cohorts",
    category: "Speaking & Fluency",
    audience: "Students & Young Professionals",
    duration: "4 Weeks · Live Small Groups",
    format: "Online Interactive · Peer Circles",
    highlight: "300+ Students Guided Past Stage Anxiety",
    description:
      "Intimate, mentor-guided communication cohorts designed to eliminate stage fright, sharpen vocal delivery, and build effortless spontaneous articulation.",
    outcomes: [
      "Small-batch speaking labs with personalized feedback loops",
      "Impromptu framing drills for interviews, GD rounds, and pitches",
      "Peer accountability without judgment or corporate posturing",
    ],
    mentorNote: "Includes small-group fluency circles guided by experienced mentors like Mrs. Shweta Shukla.",
  },
  {
    id: "casing-debate",
    slug: "casing-debate",
    title: "Business Casing & Impromptu Debate Clashes",
    category: "Casing & Strategy",
    audience: "Aspiring Consultants, Analysts & Debaters",
    duration: "Weekly Sprints",
    format: "Live Hybrid Showcases",
    highlight: "400+ Casing Outlines Solved",
    description:
      "High-energy weekly arenas where participants dissect real corporate bottlenecks, defend sharp viewpoints on stage, and master structured MECE thinking.",
    outcomes: [
      "Hands-on practice across market sizing, GTM, and profitability cases",
      "120+ live debate and speaking showcase templates",
      "Direct prep for national competitions like SIGNAL & Unstop finals",
    ],
  },
  {
    id: "wellness-launchpad",
    slug: "wellness-launchpad",
    title: "LinkedIn Launchpad & Wellness Circles",
    category: "Community & Wellness",
    audience: "Creators, Founders & Early-Career Talent",
    duration: "Ongoing Community Track",
    format: "Virtual Circles & Proof-of-Work Labs",
    highlight: "Network Without Ego",
    description:
      "Holistic career growth combining personal branding sprints (LinkedIn Launchpad, CV clinics, mock interviews) with candid Wellness Circles that keep young builders grounded.",
    outcomes: [
      "Proof-of-work portfolio audits & LinkedIn positioning frameworks",
      "Genuine peer networking focused on collaboration over card-swapping",
      "Mental resilience & burnout-prevention community check-ins",
    ],
  },
];

export interface ImmersionModule {
  id: string;
  title: string;
  category: "Leadership" | "Strategy" | "Industry" | "Culture";
  daysRequired: number;
  summary: string;
  deliverable: string;
}

export const IMMERSION_MODULES: ImmersionModule[] = [
  {
    id: "spotlight-stage",
    title: "The Spotlight Arena & Creative Showdown",
    category: "Leadership",
    daysRequired: 1,
    summary: "Spontaneous on-stage speaking, persuasion under spotlight, and behavioral observation.",
    deliverable: "Individual Stage Confidence Scorecard",
  },
  {
    id: "market-casing",
    title: "Live Market Challenge & Business Casing Sprint",
    category: "Strategy",
    daysRequired: 1,
    summary: "Cross-functional student teams solve a real-world corporate expansion or turnaround brief.",
    deliverable: "Boardroom Pitch Deck & Jury Critique",
  },
  {
    id: "corporate-visits",
    title: "NCR Corporate & Startup Ecosystem Visits",
    category: "Industry",
    daysRequired: 1,
    summary: "Curated site visits and candid Q&As with operators, founders, and HR leaders in Delhi-NCR.",
    deliverable: "Industry Immersion Field Report",
  },
  {
    id: "tech-ai-sprint",
    title: "Applied AI & Digital Product Buildathon",
    category: "Strategy",
    daysRequired: 1,
    summary: "Rapid prototyping lab pairing technical and non-technical students to ship usable concepts.",
    deliverable: "Working Prototype Demo",
  },
  {
    id: "policy-heritage",
    title: "New Delhi Policy, Civic & Heritage Circuit",
    category: "Culture",
    daysRequired: 1,
    summary: "Guided institutional and cultural exploration connecting India's civic roots with youth leadership.",
    deliverable: "Civic Leadership Reflection",
  },
  {
    id: "placement-clinic",
    title: "Mock Interviews, CV Clinics & PPI Prep",
    category: "Leadership",
    daysRequired: 1,
    summary: "1-on-1 resume teardowns, structured HR/case mock interviews, and executive presence coaching.",
    deliverable: "Placement Readiness Dossier",
  },
];
