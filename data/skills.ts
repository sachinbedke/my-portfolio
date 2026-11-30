export interface SkillItem {
  name: string;
  tag?: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: Record<string, SkillCategory> = {
  frontend: {
    title: "Frontend & Mobile",
    description: "Building responsive mobile apps and interactive web interfaces.",
    skills: [
      { name: "React Native", tag: "Mobile Core" },
      { name: "Expo", tag: "Mobile Ecosystem" },
      { name: "React.js", tag: "Web" },
      { name: "Next.js", tag: "SSR & Full-Stack" },
      { name: "TypeScript", tag: "Type Safety" },
      { name: "JavaScript", tag: "ES6+" },
      { name: "Tailwind CSS", tag: "Styling" },
      { name: "NativeWind", tag: "Mobile Styling" },
      { name: "HTML5", tag: "Semantic Markup" },
      { name: "CSS3", tag: "Responsive Design" },
    ],
  },
  backend: {
    title: "Backend & Database",
    description: "Architecting REST APIs, database schemas, and server-side validation.",
    skills: [
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "REST API Framework" },
      { name: "MongoDB", tag: "NoSQL Database" },
      { name: "Mongoose", tag: "ODM & Schema Design" },
      { name: "REST API Development", tag: "Integration & Architecture" },
      { name: "Zod", tag: "Schema Validation" },
    ],
  },
  stateManagement: {
    title: "State & Data Persistence",
    description: "Managing predictable global state, asynchronous caching, and local storage.",
    skills: [
      { name: "Redux Toolkit", tag: "Global State" },
      { name: "RTK Query", tag: "API Caching" },
      { name: "TanStack Query", tag: "Server State" },
      { name: "AsyncStorage", tag: "Mobile Storage" },
      { name: "MMKV", tag: "Fast Storage" },
    ],
  },
  tools: {
    title: "Tools & Ecosystem",
    description: "Version control, mobile debugging, testing, and cloud deployment.",
    skills: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration & CI/CD" },
      { name: "Android Studio", tag: "Mobile Emulation & Builds" },
      { name: "VS Code", tag: "IDE" },
      { name: "Postman", tag: "API Testing" },
      { name: "Firebase", tag: "Auth & Backend Services" },
    ],
  },
};
