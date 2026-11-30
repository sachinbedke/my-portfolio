export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Mobile" | "Full-Stack" | "Web Application";
  technologies: string[];
  description: string;
  overview: string;
  problemSolved: string;
  features: string[];
  myContribution: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPrivateRepo?: boolean;
}

export const projects: Project[] = [
  {
    id: "jewelry-repair-management",
    title: "Jewelry Repair Management System",
    subtitle: "Enterprise Role-Based Workflow & Ticket System",
    category: "Mobile",
    technologies: ["React Native", "Node.js", "Express", "MongoDB", "REST APIs"],
    description:
      "A role-based jewelry repair and ticket management application with separate workflows for shop staff, supervisors, and external craftsmen (Karigars).",
    overview:
      "The Jewelry Repair Management System coordinates end-to-end artisan workflows across multiple workshop roles. It eliminates paperwork and manual errors in managing delicate jewelry items, tracking physical custody, repair stages, and delivery timelines.",
    problemSolved:
      "Traditional jewelry repair relies on physical logbooks and verbal handoffs, leading to lost repair tickets, untracked delays by external Karigars, and lack of accountability. This application established a transparent, traceable digital lifecycle with strict status transitions.",
    features: [
      "Repair ticket creation and dynamic lifecycle tracking",
      "Role-based permission gating for shop staff, supervisors, and Karigars",
      "Detailed status transitions (Intake, Assigned, In Repair, Inspection, Ready)",
      "Karigar external task allocation and assignment history",
      "Due-date validation and automated delay alerts",
      "Controlled status updates with supervisor authorization checks",
    ],
    myContribution: [
      "Architected responsive React Native screens tailored for quick mobile data entry by retail staff.",
      "Engineered backend REST endpoints in Node.js/Express for role-verified status transitions.",
      "Modeled relational-style MongoDB document schemas for repair jobs, item details, and historical audit logs.",
      "Implemented strict permission guards preventing Karigars from modifying unauthorized ticket fields.",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    isPrivateRepo: true,
  },
  {
    id: "pcp-crm-operations",
    title: "PCP – CRM & Operations Mobile App",
    subtitle: "Cross-Platform Business Operations Suite",
    category: "Mobile",
    technologies: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "REST APIs"],
    description:
      "A business operations and CRM mobile application integrated with a web dashboard for complete enterprise management.",
    overview:
      "PCP Mobile connects on-field sales executives and operations managers with the core enterprise system. It provides real-time access to customer leads, proforma invoicing, operational KPIs, and daily activity logs from any mobile device.",
    problemSolved:
      "Field teams experienced significant friction syncing client updates and generating accurate proforma invoices while away from desktop computers. PCP delivered an offline-capable, instant mobile workflow synchronized in real time with the web backend.",
    features: [
      "Comprehensive lead pipeline management and status updates",
      "Proforma invoice generation and customer record linking",
      "Fine-grained role-based access control and conditional views",
      "Operations dashboard with real-time KPI metrics and visual reports",
      "Field team activity logging and client meeting history",
      "Reliable REST API integrations with robust retry mechanisms",
      "Modular, reusable UI component design system",
    ],
    myContribution: [
      "Developed cross-platform mobile UI using React Native, Expo, and TypeScript.",
      "Configured Redux Toolkit slices and RTK Query endpoints for smooth cached data access.",
      "Integrated secure authentication tokens and role-aware navigation flow.",
      "Designed reusable UI components (form fields, status pills, data cards) used across the application.",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    isPrivateRepo: true,
  },
  {
    id: "service-pro-crm-chatbot-builder",
    title: "Service Pro – CRM Chatbot Builder",
    subtitle: "Next-Gen AI Bot Configuration & Knowledge Platform",
    category: "Full-Stack",
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    description:
      "A CRM chatbot builder platform for managing chatbots, leads, knowledge bases, and AI integrations.",
    overview:
      "Service Pro provides companies with an intuitive dashboard to design, configure, and embed intelligent CRM chatbots. The platform allows uploading knowledge documents, setting model prompts, styling widgets, and capturing qualified leads automatically.",
    problemSolved:
      "Businesses often struggle with fragmented support channels and complex AI integration. Service Pro enables non-technical teams to train bots on customized PDF manuals and immediately gather qualified leads into CRM pipelines.",
    features: [
      "Multi-bot creation and lifecycle management dashboard",
      "Custom AI model prompt and behavior configuration",
      "PDF knowledge base upload, indexing, and vector context lookup",
      "Integrated CRM lead capture table with export capabilities",
      "Chatbot theme and visual widget customization preview",
      "Scalable backend API integration for asynchronous processing",
    ],
    myContribution: [
      "Built clean, responsive dashboard views using Next.js App Router and Tailwind CSS.",
      "Developed backend endpoints for handling document uploads and bot configuration schemas.",
      "Implemented lead storage, filtering, and pagination using MongoDB and Mongoose.",
      "Crafted interactive bot preview sandbox reflecting user theme choices in real time.",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    isPrivateRepo: true,
  },
  {
    id: "ellora-mobile-app",
    title: "Ellora – Mobile Application",
    subtitle: "Modern Mobile Experience with Real-Time Services",
    category: "Mobile",
    technologies: ["React Native", "Expo", "TypeScript", "Firebase"],
    description:
      "A mobile application with modern user interfaces and integrated backend functionality.",
    overview:
      "Ellora is a mobile application engineered with a clean, user-centric mobile UI and backed by cloud real-time data persistence.",
    problemSolved:
      "Delivered a fluid, high-frame-rate mobile user experience with responsive state synchronization and seamless authentication.",
    features: [
      "Modern, polished mobile user interface built with Expo and TypeScript",
      "Firebase authentication and secure session persistence",
      "Real-time database synchronization and event subscriptions",
      "Responsive layout optimized for varied mobile screen dimensions",
    ],
    myContribution: [
      "Designed and coded responsive mobile screens adhering to modern mobile UI design guidelines.",
      "Wrote strongly typed TypeScript models and component interfaces.",
      "Integrated Firebase authentication flow and cloud database operations.",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    isPrivateRepo: true,
  },
  {
    id: "job-portal-platform",
    title: "Job Portal Platform",
    subtitle: "Full-Stack Employment & Candidate Application Suite",
    category: "Full-Stack",
    technologies: ["React", "Redux", "Node.js", "Express", "MongoDB", "CSS"],
    description:
      "A job portal application with authentication, CRUD functionality, responsive UI, and optimized backend queries.",
    overview:
      "A comprehensive web platform connecting job seekers with hiring companies. Features separate workflows for posting vacancies, filtering applicants, uploading resumes, and tracking applications through hiring stages.",
    problemSolved:
      "Addressed sluggish recruitment interfaces by building a lightweight, responsive interface with optimized database indexing and swift query execution.",
    features: [
      "Dual user authentication with distinct recruiter and candidate roles",
      "Full CRUD operations for job vacancy listings and candidate profiles",
      "Search, filter, and pagination for fast job discovery",
      "Application tracking system (ATS) pipeline for recruiters",
      "Optimized MongoDB indexing for low-latency queries",
    ],
    myContribution: [
      "Built interactive candidate and recruiter portals using React and Redux.",
      "Developed RESTful CRUD API endpoints using Node.js and Express.",
      "Designed MongoDB data schemas for users, job postings, and submitted applications.",
      "Implemented client-side form validations and defensive error boundaries.",
    ],
    githubUrl: "https://github.com/sachinbedke",
    liveUrl: undefined,
    isPrivateRepo: false,
  },
];
