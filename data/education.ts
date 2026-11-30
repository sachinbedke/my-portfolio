export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  description?: string;
  field: string;
}

export const educations: EducationItem[] = [
  {
    id: "mca-sppu",
    degree: "Master of Computer Applications (MCA)",
    institution: "Savitribai Phule Pune University (SPPU)",
    period: "2024 – June 2026",
    status: "Completed",
    field: "Computer Applications, Software Engineering & Advanced Algorithms",
    description:
      "Advanced studies in software architecture, distributed systems, modern web and mobile application engineering, database administration, and algorithms.",
  },
  {
    id: "bcs-bamu",
    degree: "Bachelor of Computer Science (BCS)",
    institution: "Dr. Babasaheb Ambedkar Marathwada University (BAMU)",
    period: "October 2021 – June 2024",
    status: "Completed",
    field: "Computer Science, Data Structures & Object-Oriented Programming",
    description:
      "Comprehensive foundation in core computer science principles, C/C++, Java, DBMS, web technologies, software design, and operating systems.",
  },
];
