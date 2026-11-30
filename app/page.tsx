import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundGlow } from "@/components/ui/BackgroundGlow";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { profileData } from "@/data/profile";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: profileData.role,
    url: "https://sachinbedke.dev",
    sameAs: [
      profileData.contact.github,
      profileData.contact.linkedin,
    ],
    knowsAbout: [
      "React Native",
      "Expo",
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "REST APIs",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Savitribai Phule Pune University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Dr. Babasaheb Ambedkar Marathwada University",
      },
    ],
    email: `mailto:${profileData.contact.email}`,
  };

  return (
    <>
      {/* Structured JSON-LD Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative min-h-screen bg-[#08090d] text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-white">
        <BackgroundGlow />
        <Navbar />

        <main className="flex-1 relative z-10">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
