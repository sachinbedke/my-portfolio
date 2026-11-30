export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  badgeText: string;
  skills: string[];
}

export const certifications: CertificationItem[] = [
  {
    id: "fcc-js-dsa",
    title: "JavaScript Data Structures and Algorithms",
    issuer: "freeCodeCamp",
    category: "Algorithms & Programming",
    badgeText: "Verified Credential",
    skills: ["Data Structures", "Algorithms", "ES6+", "Object-Oriented Programming"],
  },
  {
    id: "sololearn-js",
    title: "JavaScript",
    issuer: "SoloLearn",
    category: "Frontend Development",
    badgeText: "Certified",
    skills: ["DOM Manipulation", "Async/Await", "Functions", "Events"],
  },
  {
    id: "sololearn-css",
    title: "CSS",
    issuer: "SoloLearn",
    category: "Styling & Responsive UI",
    badgeText: "Certified",
    skills: ["Flexbox", "CSS Grid", "Responsive Design", "Transitions"],
  },
  {
    id: "sololearn-html",
    title: "HTML",
    issuer: "SoloLearn",
    category: "Web Fundamentals",
    badgeText: "Certified",
    skills: ["Semantic HTML5", "Web Accessibility", "Forms", "SEO Basics"],
  },
];
