"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, Layers, Wrench, AlertCircle, ShieldAlert } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0f111a] border border-white/10 shadow-2xl p-6 sm:p-8 z-10 text-slate-200"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="pr-12 mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-400 mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* Tech Stack Tags */}
            <div className="mb-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-slate-300 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Section 1: Overview */}
            <div className="space-y-6 text-sm sm:text-base">
              <div>
                <h4 className="flex items-center gap-2 text-white font-semibold mb-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  Overview
                </h4>
                <p className="text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/5">
                  {project.overview}
                </p>
              </div>

              {/* Section 2: Problem Solved */}
              <div>
                <h4 className="flex items-center gap-2 text-white font-semibold mb-2">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  Problem Solved
                </h4>
                <p className="text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/5">
                  {project.problemSolved}
                </p>
              </div>

              {/* Section 3: Key Features */}
              <div>
                <h4 className="flex items-center gap-2 text-white font-semibold mb-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Key Features
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/5 text-slate-300 text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 4: My Contribution */}
              <div>
                <h4 className="flex items-center gap-2 text-white font-semibold mb-3">
                  <Wrench className="w-4 h-4 text-indigo-400" />
                  My Engineering Contribution
                </h4>
                <ul className="space-y-2">
                  {project.myContribution.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Repository / Demo Status */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                {project.isPrivateRepo ? (
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-400/90 bg-amber-400/10 px-3.5 py-2 rounded-lg border border-amber-400/20">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>Production / Private Client Repository (Under NDA)</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
