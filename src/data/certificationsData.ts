export interface CertificationItem {
  id: string;
  num: string;
  title: string;
  category: "certificate" | "achievement";
  badge: string;
  badgeType: "simulation" | "legend" | "finalist" | "certified" | "runner-up" | "community";
  year: string;
  description: string;
  tags: string[];
  metaLabel: string;
  metaType: "check" | "trophy" | "community" | "medal" | "award";
  proofType: "pdf" | "url" | "none";
  proofUrl?: string;
  actionText: string;
}

export const certificationsData: CertificationItem[] = [
  {
    id: "deloitte-data-analytics",
    num: "01",
    title: "Deloitte Data Analytics Job Simulation",
    category: "certificate",
    badge: "JOB SIMULATION",
    badgeType: "simulation",
    year: "2024",
    description:
      "Completed practical simulation involving data analytics, business intelligence dashboards, and client-facing analytical solutions.",
    tags: ["Data Analytics", "Data Modeling", "Tableau", "Deloitte"],
    metaLabel: "Provider: Deloitte / Forage",
    metaType: "check",
    proofType: "pdf",
    proofUrl: "/certificates/deloitte-data-analytics.pdf",
    actionText: "View Certificate",
  },
  {
    id: "gcp-arcade-legend",
    num: "02",
    title: "Google Cloud Arcade — Legend Tier (2×) & Trooper Tier (1×)",
    category: "achievement",
    badge: "LEGEND TIER",
    badgeType: "legend",
    year: "2024",
    description:
      "Achieved Google Cloud Arcade Legend Tier (2×) and Trooper Tier (1×) through consistent performance in Google Cloud’s annual cloud learning program, demonstrating cloud technology proficiency and hands-on problem-solving skills.",
    tags: ["Google Cloud", "Cloud Architecture", "DevOps", "Arcade Badges"],
    metaLabel: "Rank: Legend (2×) & Trooper (1×)",
    metaType: "award",
    proofType: "url",
    proofUrl:
      "https://www.skills.google/public_profiles/7b27ce1f-5416-434f-bd77-d896c7ccc14a",
    actionText: "Verify Profile",
  },
  {
    id: "state-chatbot-competition",
    num: "03",
    title: "State-Level Chatbot Development Competition — Top 10",
    category: "achievement",
    badge: "TOP 10 FINALIST",
    badgeType: "finalist",
    year: "2025",
    description:
      "Selected among the Top 10 teams statewide for the Final Round, demonstrating strong AI and application-development skills in 2025.",
    tags: ["Conversational AI", "NLP", "State Finals", "Full Stack AI"],
    metaLabel: "Rank: Top 10 Statewide Finalist",
    metaType: "medal",
    proofType: "none",
    actionText: "Finalist Recognition",
  },
  {
    id: "gcp-community-member",
    num: "04",
    title: "Google Cloud Community — Member",
    category: "achievement",
    badge: "COMMUNITY",
    badgeType: "community",
    year: "2024",
    description:
      "Actively participated in GCP learning paths and cloud challenges.",
    tags: ["Google Cloud", "Community", "Cloud Computing", "GCP Labs"],
    metaLabel: "Role: Active Community Member",
    metaType: "community",
    proofType: "none",
    actionText: "Community Member",
  },
  {
    id: "intro-genai-studio",
    num: "05",
    title: "Introduction to Generative AI Studio — Powered by Google Cloud",
    category: "certificate",
    badge: "CERTIFIED",
    badgeType: "certified",
    year: "2024",
    description:
      "Completed specialized training in Google Cloud's Generative AI Studio, exploring prompt engineering, foundation models, and AI application development.",
    tags: ["Generative AI", "GenAI Studio", "LLMs", "Google Cloud"],
    metaLabel: "Issuer: Google Cloud",
    metaType: "check",
    proofType: "pdf",
    proofUrl: "/certificates/intro-generative-ai-studio.pdf",
    actionText: "View Certificate",
  },
  {
    id: "prompt-engineering-simplilearn",
    num: "06",
    title: "Introduction to Prompt Engineering — Simplilearn",
    category: "certificate",
    badge: "CERTIFIED",
    badgeType: "certified",
    year: "2024",
    description:
      "Mastered fundamental concepts of prompt engineering, LLM optimization, and context structuring for modern AI workflows.",
    tags: ["Prompt Engineering", "Context Tuning", "AI Prompting", "Simplilearn"],
    metaLabel: "Issuer: Simplilearn",
    metaType: "check",
    proofType: "pdf",
    proofUrl: "/certificates/simplilearn-prompt-engineering.pdf",
    actionText: "View Certificate",
  },
  {
    id: "deloitte-cyber-security",
    num: "07",
    title: "Deloitte Cyber Security Job Simulation",
    category: "certificate",
    badge: "JOB SIMULATION",
    badgeType: "simulation",
    year: "2024",
    description:
      "Completed real-world cybersecurity scenarios, focusing on vulnerability assessment, risk management, and security governance protocols.",
    tags: ["Cybersecurity", "Risk Assessment", "Security Auditing", "Deloitte"],
    metaLabel: "Provider: Deloitte / Forage",
    metaType: "check",
    proofType: "pdf",
    proofUrl: "/certificates/deloitte-cyber-security.pdf",
    actionText: "View Certificate",
  },
  {
    id: "deloitte-technology",
    num: "08",
    title: "Deloitte Technology Job Simulation",
    category: "certificate",
    badge: "JOB SIMULATION",
    badgeType: "simulation",
    year: "2024",
    description:
      "Executed simulated enterprise technology client engagements involving software design, cloud architecture, and development deliverables.",
    tags: ["Tech Consulting", "Cloud Strategy", "Software Architecture", "Deloitte"],
    metaLabel: "Provider: Deloitte / Forage",
    metaType: "check",
    proofType: "pdf",
    proofUrl: "/certificates/deloitte-technology.pdf",
    actionText: "View Certificate",
  },
  {
    id: "hackathon-2nd-place",
    num: "09",
    title: "Hackathon — 2nd Place",
    category: "achievement",
    badge: "2ND PLACE",
    badgeType: "runner-up",
    year: "2025",
    description:
      "Achieved 2nd Place in a competitive Hackathon, showcasing technical expertise, innovation, and effective teamwork in 2025.",
    tags: ["Hackathon", "Rapid Prototyping", "Innovation", "Teamwork"],
    metaLabel: "Award: 1st Runner Up (2nd Place)",
    metaType: "trophy",
    proofType: "none",
    actionText: "Award Winner",
  },
];
