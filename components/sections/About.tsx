"use client";

import { motion } from "framer-motion";
import { Smartphone, Layers, ShieldCheck, Code2, Sparkles, MapPin, CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profileData } from "@/data/profile";

const iconMap = {
  Smartphone: Smartphone,
  Layers: Layers,
  ShieldCheck: ShieldCheck,
  Code2: Code2,
};

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="About Me"
          title="A little about me."
          subtitle="Engineering performant, reliable applications with user-centric interfaces and solid backend logic."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Narrative Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed"
          >
            <p className="font-medium text-white/95 text-lg sm:text-xl">
              {profileData.bioParagraphs[0]}
            </p>

            <p className="text-slate-300/90">
              {profileData.bioParagraphs[1]}
            </p>

            <p className="text-slate-300/90">
              {profileData.bioParagraphs[2]}
            </p>

            <p className="text-slate-300/90">
              {profileData.bioParagraphs[3]}
            </p>

            {/* Quick Location & Status info */}
            <div className="pt-4 flex flex-wrap gap-4 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>{profileData.contact.location}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Open for Full-time Roles</span>
              </div>
            </div>
          </motion.div>

          {/* Professional Highlights Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {profileData.highlights.map((item, idx) => {
              const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Sparkles;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-card p-5 rounded-2xl border border-white/[0.08] hover:border-indigo-500/30 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white tracking-wide mb-1 group-hover:text-indigo-300 transition-colors">
                        {item.label}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
