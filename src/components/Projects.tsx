"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronRight, Filter, Calendar } from "lucide-react";
import { GithubIcon } from "./icons";
import { projects, projectCategories, type Project } from "@/data/portfolio";

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card p-6 sm:p-8 rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors" aria-label="Close">
          <X size={16} />
        </button>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {project.category.map((c) => (
            <span key={c} className="px-2.5 py-0.5 text-[10px] font-mono font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">{c}</span>
          ))}
          <span className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-[var(--bg-secondary)] text-[var(--text-muted)]">{project.year}</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] mb-3">{project.title}</h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{project.longDescription}</p>
        <div className="mb-6">
          <h4 className="text-xs font-mono font-medium text-[var(--text-muted)] uppercase tracking-wider mb-2">Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span key={t} className="px-2.5 py-1 text-xs rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-primary-500/20">
            <GithubIcon width={15} height={15} /> GitHub
          </a>
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 glass rounded-xl font-medium text-sm text-[var(--text-primary)]">
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemV = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};
const cardV = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category.includes(filter));

  return (
    <section id="projects" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/5 to-transparent dark:via-primary-950/10" />
      <motion.div variants={containerV} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} className="relative max-w-6xl mx-auto">
        <motion.div variants={itemV} className="text-center mb-12">
          <span className="text-sm font-mono font-medium text-primary-400 tracking-widest uppercase mb-4 block">Portfolio</span>
          <h2 className="section-heading">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subheading">From OSINT tools to cloud apps — here&apos;s what I&apos;ve been building.</p>
        </motion.div>

        <motion.div variants={itemV} className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <Filter size={14} className="text-[var(--text-muted)] mr-1" />
          {projectCategories.map((c) => (
            <motion.button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                filter === c
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
                  : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-primary-500/30 hover:text-primary-400"
              }`}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
            >
              {c}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                variants={cardV}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
                className="group glass-card overflow-hidden cursor-pointer hover-glow"
                onClick={() => setSelected(project)}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, delay: i * 0.03 }}
              >
                <div className="h-1 bg-gradient-to-r from-primary-500 via-cyber-400 to-primary-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex flex-wrap gap-1">
                      {project.featured && (
                        <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded-full bg-cyber-400/10 text-cyber-400 border border-cyber-400/20 uppercase tracking-wider">Featured</span>
                      )}
                      {project.category.slice(0, 2).map((c) => (
                        <span key={c} className="px-1.5 py-0.5 text-[9px] font-mono rounded-md bg-primary-500/10 text-primary-400">{c}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                      <Calendar size={10} />{project.year}
                    </div>
                  </div>
                  <h3 className="text-base font-display font-semibold text-[var(--text-primary)] mb-2 group-hover:text-primary-400 transition-colors line-clamp-1">{project.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.techStack.slice(0, 3).map((t) => (
                      <span key={t} className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-color)]">{t}</span>
                    ))}
                    {project.techStack.length > 3 && <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-[var(--bg-secondary)] text-[var(--text-muted)]">+{project.techStack.length - 3}</span>}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)]">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-primary-400 transition-colors" onClick={(e) => e.stopPropagation()}>
                      <GithubIcon width={12} height={12} /> Source
                    </a>
                    <span className="flex items-center gap-0.5 text-xs text-primary-400 font-medium group-hover:gap-1.5 transition-all">
                      Details <ChevronRight size={12} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
