/** All text on the site lives here. Every fact comes from the résumé or a project repository. */

export type ProjectVisual = "sign" | "nomad" | "link" | "audit";

export type Entry = {
  id: string;
  name: string;
  /** Short lines under the name: role, place, dates. */
  meta: string[];
  lead: string;
  facts: string[];
  tools: string;
  link?: { label: string; href: string };
  visual?: ProjectVisual;
};

export const site = {
  url: "https://portfolio-ewte.vercel.app",
  name: "Pranjal Upadhyay",
  title: "Pranjal Upadhyay, software engineer",
  description:
    "Software engineer in Hyderabad, India. Co-inventor of a sign language recognition system and builder of an offline-first app for fish farmers.",
  headline: "I built software that reads sign language.",
  intro:
    "Pranjal Upadhyay, software engineer at HCLTech in Hyderabad, India. I’ve also built an offline app for fish farmers.",
  contact: "Have a role or a project in mind? Email me.",
  email: "pranjalup25@gmail.com",
  resume: "/resume.pdf",
};

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pranjal-upadhyay-388205249/" },
  { label: "GitHub", href: "https://github.com/Pranjal-Upadhyay" },
  { label: "LeetCode", href: "https://leetcode.com/u/Pranjalup/" },
];

export const jobs: Entry[] = [
  {
    id: "hcltech",
    name: "HCLTech",
    meta: ["Senior Software Engineer", "July 2026 to present"],
    lead: "I check that insurance documents are right before customers receive them.",
    facts: [
      "Validate state-by-state rollouts and own validation for 6 rollout stories",
      "Test an 8-stage Kafka pipeline of Spring Boot services on Kubernetes",
      "Trace why packets fail, from missing rules to wrong effective dates",
    ],
    tools: "Kafka, Spring Boot, Kubernetes, Postman, Jira",
  },
  {
    id: "technogeo",
    name: "TechnoGeo",
    meta: ["App and Dashboard Development Intern", "February to July 2026"],
    lead: "I designed and built an offline-first app for fish farmers in Bihar.",
    facts: [
      "Built the mobile app, backend services and web dashboard independently",
      "Covered registration, pond monitoring, surveys, subsidies and a marketplace",
      "Made it work without a connection and sync when one returns",
    ],
    tools: "React Native, Expo, TypeScript, PostgreSQL, WatermelonDB",
  },
  {
    id: "nic",
    name: "NIC",
    meta: ["Software Engineer Intern", "National Informatics Centre, Patna", "May to July 2025"],
    lead: "I built a bilingual platform for monitoring lightning alerts.",
    facts: ["Showed alerts on a map at district and block level", "Added secure tools for administrators"],
    tools: "Angular, Node.js, MongoDB, Leaflet",
  },
];

export const projects: Entry[] = [
  {
    id: "sign-language",
    name: "Sign language",
    meta: ["Co-inventor", "Published Indian patent application"],
    lead: "Recognises 40 signs from hand movement, on a computer as small as a Raspberry Pi.",
    facts: [
      "97.42% accuracy, with 58 ms latency on a CPU",
      "93.52% accuracy on a Raspberry Pi 4",
      "Tested across 1,600+ videos",
      "Patent application 202641085187",
    ],
    tools: "Python, MediaPipe, multi-branch TCN",
    link: { label: "See the sign language code", href: "https://github.com/Pranjal-Upadhyay/sign_language_tcn" },
    visual: "sign",
  },
  {
    id: "nomadai",
    name: "NomadAI",
    meta: ["AI travel planner", "Live product"],
    lead: "Plans a trip day by day from a destination and dates.",
    facts: [
      "Matches every suggested activity to a real place on Google",
      "Lets friends plan together live, vote and split costs",
    ],
    tools: "Next.js, TypeScript, Supabase, Groq",
    link: { label: "Open NomadAI", href: "https://nomad-ai-xi.vercel.app/" },
    visual: "nomad",
  },
  {
    id: "linkmind",
    name: "LinkMind",
    meta: ["AI link organiser", "Code on GitHub"],
    lead: "Reads the links you save and files them in Notion.",
    facts: ["Summarises each link and picks or creates a topic", "Skips links you have already saved"],
    tools: "Next.js, TypeScript, Groq, Notion API",
    link: { label: "See the LinkMind code", href: "https://github.com/Pranjal-Upadhyay/LINKMIND" },
    visual: "link",
  },
  {
    id: "ui-audit-pro",
    name: "UI Audit Pro",
    meta: ["Testing tool", "Code on GitHub"],
    lead: "Finds interface and integration problems in web apps.",
    facts: ["Checks the live page and the source code", "Says what it could not check, as well as what it found"],
    tools: "Python, Playwright, axe-core",
    link: { label: "See the UI Audit Pro code", href: "https://github.com/Pranjal-Upadhyay/ui-audit-pro" },
    visual: "audit",
  },
];

/** The two lists the hand counts through, in page order. */
export const chapters = [
  { id: "experience", title: "Experience", summary: "Where I’ve worked", entries: jobs },
  { id: "projects", title: "Projects", summary: "Things I’ve built", entries: projects },
];

export const moreWork: [string, string][] = [
  ["Clubify", "Club management for members, leads and the board"],
  ["Lappy", "A desktop AI assistant that floats above other apps"],
  ["Code Explainer", "Explains code snippets in plain language"],
  ["Natural Gas ETF Tracker", "Collects fund data daily into a spreadsheet"],
];

export const skills: [string, string][] = [
  ["Languages", "Java, C++, Python, JavaScript, TypeScript, SQL"],
  ["Building", "Spring Boot, Node.js, React, React Native, Next.js, Angular"],
  ["Data and cloud", "PostgreSQL, MongoDB, Supabase, Kafka, AWS, Docker"],
  ["AI", "LLM integration, prompt engineering, tool calling"],
  ["Education", "B.Tech in Computer Science, VIT Chennai, 2022–2026, CGPA 8.66"],
];
