import Link from "next/link";
import { ArrowLeft, Download, Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { educations } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { certifications } from "@/data/certifications";

export const metadata = {
  title: "Resume | Sachin Bedke – React Native & Full-Stack Developer",
  description: "Curriculum Vitae of Sachin Bedke: Mobile & Full-Stack Developer.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#08090d] text-slate-200 py-10 px-4 sm:px-6 print:bg-white print:text-black print:p-0">
      {/* Top action bar - hidden on print */}
      <div className="max-w-4xl mx-auto mb-8 flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="/Sachin_Bedke_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md shadow-indigo-600/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Printable Resume Container */}
      <div className="max-w-4xl mx-auto bg-[#0d0f17] border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl print:border-none print:shadow-none print:p-6 print:bg-white print:text-black">
        {/* Header */}
        <div className="border-b border-white/10 print:border-neutral-300 pb-6 mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white print:text-black tracking-tight">
            {profileData.name}
          </h1>
          <p className="text-lg font-semibold text-indigo-400 print:text-neutral-800 mt-1">
            {profileData.role}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-xs sm:text-sm text-slate-400 print:text-neutral-600">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-indigo-400 print:text-neutral-700" />
              {profileData.contact.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-indigo-400 print:text-neutral-700" />
              {profileData.contact.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-indigo-400 print:text-neutral-700" />
              {profileData.contact.location}
            </span>
            <span className="flex items-center gap-1.5">
              <LinkedinIcon className="w-3.5 h-3.5 text-indigo-400 print:text-neutral-700" />
              linkedin.com/in/sachinbedke
            </span>
            <span className="flex items-center gap-1.5">
              <GithubIcon className="w-3.5 h-3.5 text-indigo-400 print:text-neutral-700" />
              github.com/sachinbedke
            </span>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="mb-6">
          <h2 className="text-xs uppercase tracking-wider font-bold text-indigo-400 print:text-neutral-800 mb-2">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-300 print:text-neutral-700 leading-relaxed">
            {profileData.bioParagraphs.join(" ")}
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-6">
          <h2 className="text-xs uppercase tracking-wider font-bold text-indigo-400 print:text-neutral-800 mb-2">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {Object.values(skillCategories).map((cat) => (
              <div key={cat.title} className="bg-white/[0.02] print:bg-neutral-50 p-3 rounded-lg border border-white/5 print:border-neutral-200">
                <span className="font-semibold text-white print:text-black block mb-1">
                  {cat.title}:
                </span>
                <span className="text-slate-400 print:text-neutral-700">
                  {cat.skills.map((s) => s.name).join(", ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-6">
          <h2 className="text-xs uppercase tracking-wider font-bold text-indigo-400 print:text-neutral-800 mb-3">
            Work Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="text-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="font-bold text-white print:text-black">
                    {exp.position} — <span className="text-indigo-400 print:text-neutral-800">{exp.company}</span>
                  </h3>
                  <span className="text-xs text-slate-400 print:text-neutral-600">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-2 space-y-1.5 list-disc list-inside text-xs sm:text-sm text-slate-300 print:text-neutral-700">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Key Projects */}
        <div className="mb-6">
          <h2 className="text-xs uppercase tracking-wider font-bold text-indigo-400 print:text-neutral-800 mb-3">
            Key Projects
          </h2>
          <div className="space-y-3">
            {projects.slice(0, 3).map((proj) => (
              <div key={proj.id} className="text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white print:text-black">
                    {proj.title}
                  </h3>
                  <span className="text-slate-500 font-mono text-xs">
                    {proj.technologies.slice(0, 4).join(", ")}
                  </span>
                </div>
                <p className="text-slate-400 print:text-neutral-700 text-xs mt-0.5">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10 print:border-neutral-300">
          <div>
            <h2 className="text-xs uppercase tracking-wider font-bold text-indigo-400 print:text-neutral-800 mb-2">
              Education
            </h2>
            <div className="space-y-2 text-xs">
              {educations.map((edu) => (
                <div key={edu.id}>
                  <p className="font-bold text-white print:text-black">{edu.degree}</p>
                  <p className="text-slate-400 print:text-neutral-600">{edu.institution} ({edu.period})</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-wider font-bold text-indigo-400 print:text-neutral-800 mb-2">
              Certifications
            </h2>
            <div className="space-y-1 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id} className="text-slate-300 print:text-neutral-700">
                  • {cert.title} — <span className="text-slate-500 print:text-neutral-600">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
