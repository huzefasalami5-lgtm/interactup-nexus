export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  status: "LIVE NOW" | "UPCOMING" | "SEASONAL EDITION" | "RECURRING";
  dateLabel: string;
  targetDateIso?: string;
  category: "Hackathon" | "Summit" | "Competition" | "Networking";
  prizeOrPerk: string;
  audience: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  externalUrl?: string;
}

export const EVENTS: EventItem[] = [
  {
    id: "nexus-hackathon",
    title: "InteractUp Nexus National Hackathon",
    subtitle: "3-Round Project-Based Digital Innovation Challenge",
    status: "LIVE NOW",
    dateLabel: "28 Nov – 12 Dec 2026 (Round 1 Live)",
    targetDateIso: "2026-12-12T05:37:00+05:30",
    category: "Hackathon",
    prizeOrPerk: "₹50,000 Pool + ₹50,000 Deployment Bonus + PPI",
    audience: "Developers, UI/UX Designers & AI Builders (Teams of 1–3)",
    description:
      "Reimagine InteractUp's digital flagship from the ground up with bold 3D interactions, intuitive multi-audience UX, and deployable engineering.",
    highlights: [
      "Top 5 Winners receive ₹10,000 each + Internship opportunities",
      "Additional ₹50,000 Exceptional Work Bonus for real-world deployable sites",
      "Three progressive project-based rounds testing craft and execution",
    ],
    ctaLabel: "View Challenge Brief",
  },
  {
    id: "intl-youth-summit",
    title: "International Youth Summit (Dec Edition)",
    subtitle: "Global Dialogues, Cross-University Collaboration & Winners' Arena",
    status: "SEASONAL EDITION",
    dateLabel: "December 2026 · New Delhi & Hybrid",
    targetDateIso: "2026-12-20T09:00:00+05:30",
    category: "Summit",
    prizeOrPerk: "Global Delegate Certification & Winners' Arena",
    audience: "College Delegations, Young Leaders & International Peers",
    description:
      "A signature convergence uniting ambitious students across Indian universities and international youth circles for policy dialogues, venture pitches, and high-stakes leadership showcases.",
    highlights: [
      "Cross-university policy & entrepreneurship roundtables",
      "Exclusive Winners' Arena for top national delegates",
      "Direct networking with institutional deans, founders & mentors",
    ],
    ctaLabel: "Reserve Delegate Seat",
  },
  {
    id: "signal-competition",
    title: "SIGNAL — National Critical Thinking Competition",
    subtitle: "Zero-Prep High-Pressure Live Scenario Arena",
    status: "UPCOMING",
    dateLabel: "Quarterly National Edition",
    category: "Competition",
    prizeOrPerk: "National Rank + Mentorship + PPI Fast-Track",
    audience: "Undergraduate & Postgraduate Problem Solvers",
    description:
      "No rehearsed slides. Participants step into fast-paced live crisis and strategy scenarios where clarity of thought, speed, and ethical judgment decide the podium.",
    highlights: [
      "Live unscripted decision-making under real-time clock pressure",
      "Evaluated on structured framing, clarity, and composure",
      "Hosted across Unstop & InteractUp live virtual arenas",
    ],
    ctaLabel: "Practice in SIGNAL Arena",
  },
  {
    id: "interactup-professionals",
    title: "InteractUp Professionals: Network to Net Worth",
    subtitle: "Real-World Outreach & Corporate Relationship Challenge",
    status: "RECURRING",
    dateLabel: "Rolling National Cohorts",
    category: "Networking",
    prizeOrPerk: "Pre-Placement Interviews & Executive Mentorship",
    audience: "Students & Early-Career Professionals",
    description:
      "A practical national challenge transforming passive LinkedIn profiles into real corporate conversations, mentorship relationships, and career breakthroughs.",
    highlights: [
      "Structured cold-outreach & value-first networking sprints",
      "Live corporate mentor critiques & portfolio reviews",
      "Pathway to core committee and Founder's Office opportunities",
    ],
    ctaLabel: "Join Next Cohort",
  },
];
