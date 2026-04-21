"use client";

import { motion } from "framer-motion";
import { Shield, Code2, Cloud, Crosshair } from "lucide-react";
import { aboutData } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const itemV = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};
const focusIcons = [Crosshair, Cloud, Code2, Shield];

export default function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/5 to-transparent dark:via-primary-950/10" />

      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative max-w-6xl mx-auto"
      >
        <motion.div variants={itemV} className="text-center mb-14">
          <span className="text-sm font-mono font-medium text-primary-400 tracking-widest uppercase mb-4 block">About Me</span>
          <h2 className="section-heading">Get to know <span className="gradient-text">me</span></h2>
          <p className="section-subheading">A developer who thinks like a hacker, and a hacker who builds like a developer.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <motion.div variants={itemV} className="space-y-5">
            <div className="glass-card p-6 md:p-8 gradient-border">
              <p className="text-[var(--text-secondary)] leading-relaxed text-base md:text-lg">{aboutData.bio}</p>
            </div>
            <div className="glass-card p-6 md:p-8">
              <p className="text-[var(--text-muted)] leading-relaxed text-sm md:text-base">{aboutData.extendedBio}</p>
            </div>
          </motion.div>

          <div className="space-y-5">
            <motion.div variants={itemV} className="grid grid-cols-2 gap-3 sm:gap-4">
              {aboutData.highlights.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-card p-5 text-center hover-glow group cursor-default"
                  whileHover={{ scale: 1.04, y: -5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <motion.span
                    className="text-3xl md:text-4xl font-bold font-display gradient-text block mb-1.5"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 300 }}
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-xs text-[var(--text-muted)]">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemV} className="glass-card p-6 md:p-8">
              <h3 className="text-base font-display font-semibold text-[var(--text-primary)] mb-5">Core Focus Areas</h3>
              <div className="space-y-3.5">
                {aboutData.focus.map((area, i) => {
                  const Icon = focusIcons[i];
                  return (
                    <motion.div
                      key={area}
                      className="flex items-center gap-3.5 group"
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                    >
                      <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-r from-primary-500/15 to-cyber-400/15 flex items-center justify-center group-hover:from-primary-500/25 group-hover:to-cyber-400/25 transition-colors">
                        <Icon size={16} className="text-primary-400" />
                      </div>
                      <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">{area}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
