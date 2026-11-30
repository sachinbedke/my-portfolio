"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { educations } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          badge="Academic Background"
          title="Education."
          subtitle="Formal foundations in computer science, distributed software engineering, and computational algorithms."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educations.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Award className="w-3 h-3" />
                    <span>{edu.status}</span>
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {edu.degree}
                </h3>
                <p className="text-xs sm:text-sm text-indigo-400 font-medium mt-1">
                  {edu.institution}
                </p>

                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {edu.field}
                </p>
                {edu.description && (
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>{edu.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
