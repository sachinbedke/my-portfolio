"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Server,
  Database,
  Wrench,
  Smartphone,
  Cpu,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/data/skills";

const categoryIcons = {
  frontend: Smartphone,
  backend: Server,
  stateManagement: Database,
  tools: Wrench,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = Object.entries(skillCategories);

  return (
    <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6 relative bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Technical Skills"
          title="Tools & Technologies."
          subtitle="A comprehensive toolkit refined through production applications, scalable architectures, and maintainable codebases."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "all"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5"
            }`}
          >
            All Categories
          </button>
          {categories.map(([key, cat]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === key
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories
            .filter(([key]) => activeTab === "all" || activeTab === key)
            .map(([key, cat], catIdx) => {
              const IconComp = categoryIcons[key as keyof typeof categoryIcons] || Cpu;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: catIdx * 0.1 }}
                  className="glass-card rounded-2xl p-6 sm:p-7 border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    {/* Skill items */}
                    <div className="flex flex-wrap gap-2.5 mt-6">
                      {cat.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="group/item flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 hover:border-indigo-500/30 transition-all cursor-default"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/80 group-hover/item:scale-125 transition-transform" />
                          <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover/item:text-white">
                            {skill.name}
                          </span>
                          {skill.tag && (
                            <span className="text-[10px] text-slate-500 group-hover/item:text-indigo-300 font-mono">
                              • {skill.tag}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
