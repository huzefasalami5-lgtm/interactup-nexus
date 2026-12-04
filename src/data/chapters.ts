export interface ChapterHub {
  id: string;
  city: string;
  role: string;
  scope: "india" | "global";
  collegesCount: number;
  activeMembers: string;
  focus: string;
  coordinates: { lat: number; lng: number };
}

export const CHAPTER_HUBS: ChapterHub[] = [
  {
    id: "delhi-ncr",
    city: "New Delhi & NCR",
    role: "National HQ & University Immersion Hub",
    scope: "india",
    collegesCount: 16,
    activeMembers: "1,850+",
    focus: "University Immersion, International Youth Summit & Corporate Visits",
    coordinates: { lat: 28.61, lng: 77.21 },
  },
  {
    id: "mumbai",
    city: "Mumbai",
    role: "Finance & Brand Casing Hub",
    scope: "india",
    collegesCount: 8,
    activeMembers: "920+",
    focus: "Business Casing, Brand Sprints & Network to Net Worth",
    coordinates: { lat: 19.07, lng: 72.87 },
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    role: "Product, Tech & Founder Chapter",
    scope: "india",
    collegesCount: 7,
    activeMembers: "840+",
    focus: "Nexus Hackathons, AI Sprints & Founder's Office Roles",
    coordinates: { lat: 12.97, lng: 77.59 },
  },
  {
    id: "pune",
    city: "Pune",
    role: "Debate & Fluency Cluster",
    scope: "india",
    collegesCount: 5,
    activeMembers: "510+",
    focus: "Impromptu Debate Clashes & Stage Confidence Labs",
    coordinates: { lat: 18.52, lng: 73.85 },
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    role: "Engineering & Strategy Circle",
    scope: "india",
    collegesCount: 4,
    activeMembers: "430+",
    focus: "SIGNAL Critical Thinking & Placement Readiness",
    coordinates: { lat: 17.38, lng: 78.48 },
  },
  {
    id: "jaipur-chandigarh",
    city: "Jaipur & Chandigarh",
    role: "North-West Campus Alliance",
    scope: "india",
    collegesCount: 5,
    activeMembers: "480+",
    focus: "Campus Chapters, Fluency Circles & Delhi Immersion Delegations",
    coordinates: { lat: 26.91, lng: 75.78 },
  },
  {
    id: "london",
    city: "London",
    role: "International Youth Summit Delegate Circle",
    scope: "global",
    collegesCount: 4,
    activeMembers: "Global",
    focus: "Cross-University Policy Dialogues & Global Alumni Bridges",
    coordinates: { lat: 51.5, lng: -0.12 },
  },
  {
    id: "dubai",
    city: "Dubai",
    role: "MENA Youth & Entrepreneurship Bridge",
    scope: "global",
    collegesCount: 3,
    activeMembers: "Global",
    focus: "Venture Showcases & International Immersion Exchange",
    coordinates: { lat: 25.2, lng: 55.27 },
  },
  {
    id: "singapore",
    city: "Singapore",
    role: "APAC Strategy & Case Fellows",
    scope: "global",
    collegesCount: 3,
    activeMembers: "Global",
    focus: "International Case Dialogues & Cross-Border Mentorship",
    coordinates: { lat: 1.35, lng: 103.82 },
  },
];

export interface InternshipRole {
  id: string;
  title: string;
  department: string;
  mode: string;
  commitment: string;
  summary: string;
  skills: string[];
}

export const INTERNSHIP_ROLES: InternshipRole[] = [
  {
    id: "founders-office",
    title: "Founder's Office Intern",
    department: "Core Strategy & Execution",
    mode: "Remote · Direct Leadership Exposure",
    commitment: "8–12 Weeks · PPI Eligible",
    summary:
      "Shadow core leadership, structure national initiatives, coordinate institutional MOUs, and ship high-leverage cross-functional sprints.",
    skills: ["Structured Thinking", "Stakeholder Comms", "Execution"],
  },
  {
    id: "strategy-growth",
    title: "Strategy & Partnerships Associate",
    department: "Colleges & Corporate Alliances",
    mode: "Remote / Hybrid (New Delhi)",
    commitment: "8–12 Weeks · Certificate + Stipend/PPI",
    summary:
      "Design University Immersion proposals for Deans & Placement Cells and co-craft sponsor case briefs with partner brands.",
    skills: ["B2B Outreach", "Proposal Design", "Market Research"],
  },
  {
    id: "social-branding",
    title: "Social Media & Brand Storytelling Lead",
    department: "Editorial & Digital Identity",
    mode: "Remote",
    commitment: "8 Weeks · Portfolio Proof-of-Work",
    summary:
      "Shape InteractUp's voice across LinkedIn and Instagram, document summit wins, and amplify youth changemaker stories.",
    skills: ["Content Strategy", "Visual Direction", "LinkedIn Growth"],
  },
  {
    id: "community-ops",
    title: "Community & Cohort Experience Intern",
    department: "Chapters & Fluency Circles",
    mode: "Remote",
    commitment: "8 Weeks · Leadership Track",
    summary:
      "Host live debate clashes, support fluency cohorts, onboard new campus chapters, and keep peer circles vibrant.",
    skills: ["Facilitation", "Event Ops", "Community Building"],
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  category: "Student" | "Institution" | "Partner";
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Before joining the fluency circle, I froze during every placement group discussion. Four weeks of live impromptu clashes gave me the structure and calm to clear three back-to-back PPI rounds.",
    name: "Aarav Mehta",
    role: "Final-Year Economics & Debate Fellow, Delhi University",
    category: "Student",
  },
  {
    quote:
      "The 4-day New Delhi University Immersion gave our students what a semester of slides couldn't: live market pressure, corporate floor exposure, and actionable behavioral feedback.",
    name: "Dr. Nandini Verma",
    role: "Faculty Coordinator & Placement Advisor",
    category: "Institution",
  },
  {
    quote:
      "Judging InteractUp's SIGNAL and casing finals showed us candidates who don't just memorize frameworks—they think clearly under ambiguity and communicate like owners.",
    name: "Rohan Kulkarni",
    role: "Growth Strategy Lead, Partner Brand Jury",
    category: "Partner",
  },
];
