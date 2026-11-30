"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28 px-4 sm:px-6 relative bg-white/[0.01]">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Credentials"
          title="Certifications."
          subtitle="Validated proficiencies in modern JavaScript, data structures, and foundational web standards."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-5 border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {cert.badgeText}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-white tracking-tight line-clamp-2">
                  {cert.title}
                </h4>
                <p className="text-xs text-indigo-400 font-medium mt-1">
                  {cert.issuer}
                </p>

                <p className="text-[11px] text-slate-400 mt-2">
                  {cert.category}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1">
                {cert.skills.slice(0, 2).map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
