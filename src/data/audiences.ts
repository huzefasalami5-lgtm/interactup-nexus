export type AudienceId = "students" | "colleges" | "partners" | "communities";

export interface AudienceLensData {
  id: AudienceId;
  label: string;
  shortLabel: string;
  badge: string;
  headline: string;
  subheadline: string;
  accentColor: string;
  pillBg: string;
  metrics: { value: string; label: string }[];
  outcomes: {
    title: string;
    description: string;
    tag: string;
  }[];
  primaryCta: {
    label: string;
    href: string;
    actionType?: "apply" | "navigate";
    presetProgram?: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export const AUDIENCE_LENSES: AudienceLensData[] = [
  {
    id: "students",
    label: "Students & Young Professionals",
    shortLabel: "Students",
    badge: "CAREER & STAGE READINESS",
    headline: "Turn stage anxiety into commanding presence, casing mastery, and corporate proof-of-work.",
    subheadline:
      "Move beyond classroom theory with small-group fluency cohorts, impromptu debate clashes, live SIGNAL sprints, and Founder's Office internships.",
    accentColor: "#3B82F6",
    pillBg: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    metrics: [
      { value: "300+", label: "Students guided past stage anxiety" },
      { value: "400+", label: "Business casing outlines solved" },
      { value: "PPI", label: "Pre-placement & core role tracks" },
    ],
    outcomes: [
      {
        title: "Fluency & Stage Confidence Cohorts",
        description:
          "Certified small-group speaking labs—guided by mentors like Mrs. Shweta Shukla—focused on vocal clarity, structure, and poise.",
        tag: "Cohorts",
      },
      {
        title: "Live Casing & SIGNAL Arena",
        description:
          "Tackle unscripted business & policy scenarios under live countdown pressure to build razor-sharp executive thinking.",
        tag: "Competitions",
      },
      {
        title: "Rotational Leadership Internships",
        description:
          "Work directly with core teams across Founder's Office, Strategy, Social Media, and Community Growth with real proof-of-work.",
        tag: "Internships",
      },
    ],
    primaryCta: {
      label: "Apply for a Cohort",
      href: "/programs",
      actionType: "apply",
      presetProgram: "Fluency & Public Speaking Cohort",
    },
    secondaryCta: {
      label: "Try Spotlight Arena Now",
      href: "/community#arena",
    },
  },
  {
    id: "colleges",
    label: "Colleges & Educational Institutions",
    shortLabel: "Colleges",
    badge: "DEANS · IQAC · PLACEMENT CELLS",
    headline: "Bring your cohort to New Delhi for a modular 2-to-7 day experiential immersion.",
    subheadline:
      "Designed for management, engineering, law, and liberal arts faculties seeking measurable behavioral uplift, corporate exposure, and placement readiness.",
    accentColor: "#F59E0B",
    pillBg: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    metrics: [
      { value: "45+", label: "Premier institutions connected" },
      { value: "2–7 Days", label: "Modular New Delhi immersion" },
      { value: "100%", label: "Customizable to IQAC & outcomes" },
    ],
    outcomes: [
      {
        title: "Modular New Delhi Immersion",
        description:
          "Combine live market simulations, corporate industry visits, leadership workshops, and Delhi heritage/policy circuits.",
        tag: "Flagship",
      },
      {
        title: "Behavioral & Placement Diagnostics",
        description:
          "Structured behavioral observations, mock interview drills, CV clinics, and Spotlight Arena evaluations for every delegate.",
        tag: "Placement Cell",
      },
      {
        title: "Campus Chapter & Summit Seatings",
        description:
          "Launch an official InteractUp chapter on campus and unlock priority delegation passes for the International Youth Summit.",
        tag: "MOU Partner",
      },
    ],
    primaryCta: {
      label: "Configure Immersion Itinerary",
      href: "/programs#immersion-builder",
      actionType: "navigate",
    },
    secondaryCta: {
      label: "Institutional Proposal Desk",
      href: "/partners",
    },
  },
  {
    id: "partners",
    label: "Companies, Brands & Partners",
    shortLabel: "Companies & Partners",
    badge: "TALENT · CASE CHALLENGES · BRAND ROI",
    headline: "Access 5,000+ vetted problem-solvers through live case sprints and high-signal challenges.",
    subheadline:
      "Skip cold resume piles. Observe how ambitious pan-India talent communicates, frames messy strategy problems, and executes under real stakes.",
    accentColor: "#10B981",
    pillBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    metrics: [
      { value: "5,000+", label: "Active pan-India youth network" },
      { value: "120+", label: "Debate & speaking showcases" },
      { value: "₹50K+", label: "National challenge prize ecosystems" },
    ],
    outcomes: [
      {
        title: "Co-Branded National Challenges",
        description:
          "Sponsor a custom track inside SIGNAL, InteractUp Professionals, or Nexus Hackathon to crowdsource bold product and market solutions.",
        tag: "Co-Creation",
      },
      {
        title: "High-Signal PPI Hiring Pipeline",
        description:
          "Evaluate shortlisted finalists on live communication, strategic structuring, and ownership before extending Pre-Placement Interviews.",
        tag: "Hiring",
      },
      {
        title: "National NGO Youth Impact",
        description:
          "Align your CSR and employer brand with a registered national NGO empowering next-generation communicators and builders.",
        tag: "CSR & Brand",
      },
    ],
    primaryCta: {
      label: "Explore Partner Tiers & ROI",
      href: "/partners",
      actionType: "navigate",
    },
    secondaryCta: {
      label: "Submit Sponsor Brief",
      href: "/partners#inquiry",
    },
  },
  {
    id: "communities",
    label: "Communities & Aspiring Entrepreneurs",
    shortLabel: "Communities & Founders",
    badge: "SUMMITS · CHAPTERS · NETWORK TO NET WORTH",
    headline: "No card-swapping ego—just authentic peer builders, founders, and national arenas.",
    subheadline:
      "Plug into cross-university summits, impromptu debate clashes, wellness circles, and founder pitch rooms across India's fastest-growing youth hubs.",
    accentColor: "#EC4899",
    pillBg: "bg-pink-500/15 text-pink-300 border-pink-400/30",
    metrics: [
      { value: "Dec", label: "International Youth Summit Edition" },
      { value: "Pan-India", label: "Student chapters & regional hubs" },
      { value: "Live", label: "WhatsApp & Unstop active circles" },
    ],
    outcomes: [
      {
        title: "International Youth Summit",
        description:
          "Cross-university global policy & entrepreneurship dialogues culminating in the high-stakes Winners' Arena.",
        tag: "Summit",
      },
      {
        title: "Network to Net Worth Circles",
        description:
          "Peer-to-peer founder roundtables, LinkedIn Launchpad sprints, and Wellness Circles built for sustainable ambition.",
        tag: "Community",
      },
      {
        title: "Launch a Campus Chapter",
        description:
          "Lead InteractUp in your city or university—host debate clashes, local mixers, and feed talent into national championships.",
        tag: "Chapter Lead",
      },
    ],
    primaryCta: {
      label: "Explore Chapters & Events",
      href: "/community",
      actionType: "navigate",
    },
    secondaryCta: {
      label: "Join Official WhatsApp Community",
      href: "https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh",
    },
  },
];
