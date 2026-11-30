export interface ProfileData {
  name: string;
  role: string;
  rotatingTitles: string[];
  heroHeadline: string;
  heroSubheadline: string;
  bioParagraphs: string[];
  status: {
    available: boolean;
    text: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    linkedin: string;
    github: string;
    location: string;
  };
  resumeUrl: string;
  highlights: {
    label: string;
    description: string;
    icon: string;
  }[];
}

export const profileData: ProfileData = {
  name: "Sachin Bedke",
  role: "Mobile & Full-Stack Developer",
  rotatingTitles: [
    "React Native Developer",
    "Full-Stack Developer",
    "React.js Developer",
    "Next.js Developer",
  ],
  heroHeadline: "Building Mobile Experiences & Full-Stack Applications.",
  heroSubheadline:
    "I'm a Mobile & Full-Stack Developer specializing in React Native, Expo, Next.js, and Node.js. I build scalable mobile applications, modern web dashboards, and complete digital solutions.",
  bioParagraphs: [
    "I'm Sachin Bedke, a Mobile & Full-Stack Developer with hands-on experience developing production-oriented mobile applications and web applications.",
    "My primary expertise is React Native with Expo, React.js, Next.js, TypeScript, Node.js, Express, and MongoDB.",
    "I enjoy building complete features, integrating REST APIs, designing reusable components, implementing role-based permissions, managing application state, and improving application performance.",
    "I focus on writing maintainable code and delivering practical solutions to real-world problems.",
  ],
  status: {
    available: true,
    text: "Available for New Opportunities",
  },
  contact: {
    email: "sachinbedke88@gmail.com",
    phone: "+91-9529981039",
    whatsapp: "https://wa.me/919529981039",
    linkedin: "https://linkedin.com/in/sachinbedke",
    github: "https://github.com/sachinbedke",
    location: "Pune / Maharashtra, India",
  },
  resumeUrl: "/Sachin_Bedke_Resume.pdf",
  highlights: [
    {
      label: "Production Mobile Apps",
      description: "Proven experience shipping responsive React Native & Expo applications for production workflows.",
      icon: "Smartphone",
    },
    {
      label: "Full-Stack Architecture",
      description: "End-to-end development spanning Next.js web dashboards, RESTful Node.js/Express APIs, and MongoDB schemas.",
      icon: "Layers",
    },
    {
      label: "Enterprise Workflows",
      description: "Hands-on delivery of CRM, ticket management, role-based access control (RBAC), and inventory systems.",
      icon: "ShieldCheck",
    },
    {
      label: "Clean Code & Performance",
      description: "Strict TypeScript typing, Zod runtime validation, robust state management, and optimized rendering.",
      icon: "Code2",
    },
  ],
};
