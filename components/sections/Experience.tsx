"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Building2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          badge="Work History"
          title="Professional Experience."
          subtitle="Real-world engineering impact across production mobile apps, operations dashboards, and backend services."
        />

        {/* Timeline Container */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex items-center justify-center">
                <span className="relative flex h-4 w-4">
                  {exp.current && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-4 w-4 border-2 border-[#08090d] ${
                      exp.current ? "bg-indigo-500 shadow-md shadow-indigo-500/50" : "bg-slate-600"
                    }`}
                  />
                </span>
              </div>

              {/* Experience Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] hover:border-indigo-500/30 transition-all">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-2">
                      {exp.employmentType}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-indigo-300 font-medium text-sm mt-0.5">
                      <Building2 className="w-4 h-4 text-indigo-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Responsibilities list */}
                <div className="mt-5 space-y-2.5">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <div
                      key={rIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.03] text-slate-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
