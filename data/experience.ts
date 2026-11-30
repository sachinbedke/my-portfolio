export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: string;
  period: string;
  duration: string;
  location?: string;
  current?: boolean;
  responsibilities: string[];
  techStack: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "kvt-media",
    company: "KVT Media",
    position: "Mobile & Full-Stack Developer",
    employmentType: "Full-Time",
    period: "June 2025 – Present",
    duration: "Present",
    location: "Pune, India",
    current: true,
    responsibilities: [
      "Building React Native (Expo) mobile applications alongside Next.js web operations dashboards.",
      "Developing mission-critical CRM, inventory, dispatch, and production modules.",
      "Designing and integrating REST APIs using Node.js, Express, and MongoDB.",
      "Maintaining strict TypeScript types and comprehensive Zod schema validation across stack.",
      "Implementing role-based access control (RBAC) permissions and dynamic conditional navigation.",
      "Migrating legacy application data from numeric IDs to MongoDB ObjectId strings seamlessly.",
      "Building an in-app AI assistant featuring interactive chart rendering, chat history, and multi-format data export.",
      "Developing a unified reusable UI component library and design system for cross-platform consistency.",
    ],
    techStack: [
      "React Native",
      "Expo",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Zod",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
  },
  {
    id: "sdlc-corp",
    company: "SDLC Corp",
    position: "React / React Native Developer Intern",
    employmentType: "Full-Time Internship",
    period: "November 2024 – May 2025",
    duration: "7 Mos",
    location: "Pune, India",
    current: false,
    responsibilities: [
      "Developed high-performance, responsive React Native mobile user interfaces.",
      "Integrated secure REST APIs using Node.js, Express, and asynchronous middleware.",
      "Implemented centralized Redux state management for predictable global state flow.",
      "Engineered user authentication, role-based CRUD operations, and local data persistence.",
    ],
    techStack: [
      "React Native",
      "React.js",
      "Redux",
      "Node.js",
      "Express",
      "JavaScript",
      "REST APIs",
      "AsyncStorage",
    ],
  },
];
