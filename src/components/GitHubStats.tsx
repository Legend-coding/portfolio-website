"use client";

import { motion } from "framer-motion";
import { GitBranch, Star, GitCommit, Users } from "lucide-react";
import { GithubIcon } from "./icons";
import { personalInfo } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const statV = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 300 } },
};

export default function GitHubStats() {
  const stats = [
    { label: "Total Stars", value: "24", icon: Star, color: "text-yellow-400" },
    { label: "Total Commits", value: "300+", icon: GitCommit, color: "text-green-400" },
    { label: "Repositories", value: "12", icon: GitBranch, color: "text-blue-400" },
    { label: "Followers", value: "15", icon: Users, color: "text-purple-400" },
  ];

  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-50" />
      
      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative max-w-4xl mx-auto"
      >
        <motion.div variants={statV} className="text-center mb-12 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center mb-6">
            <GithubIcon width={32} height={32} className="text-[var(--text-primary)]" />
          </div>
          <h2 className="section-heading mb-4">Open Source <span className="gradient-text">Impact</span></h2>
          <p className="section-subheading">I believe in building in public and contributing to the community.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={statV}
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass-card p-6 flex flex-col items-center text-center group border-[var(--border-color)] hover:border-primary-500/30 transition-all hover-glow"
              >
                <Icon size={24} className={`${stat.color} mb-3 group-hover:scale-110 transition-transform`} />
                <span className="text-2xl font-display font-bold text-[var(--text-primary)] mb-1">{stat.value}</span>
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>

        <motion.div variants={statV} className="text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-colors group"
          >
            <GithubIcon width={16} height={16} />
            <span>Follow me on GitHub</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
