"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const itemV = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 grid-background" />
      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative max-w-6xl mx-auto"
      >
        <motion.div variants={itemV} className="text-center mb-14">
          <span className="text-sm font-mono font-medium text-primary-400 tracking-widest uppercase mb-4 block">Skills & Expertise</span>
          <h2 className="section-heading">My <span className="gradient-text">Tech Stack</span></h2>
          <p className="section-subheading">A versatile toolkit spanning security, cloud, development, and AI/ML.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {skillCategories.map((cat, ci) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                variants={itemV}
                className="glass-card p-5 md:p-7 group hover-glow"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${cat.color} flex items-center justify-center shadow-lg`}>
                    <CatIcon size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-[var(--text-primary)]">{cat.title}</h3>
                </div>
                <div className="space-y-3.5">
                  {cat.skills.map((skill, si) => {
                    const SIcon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + ci * 0.05 + si * 0.04, duration: 0.4 }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <SIcon size={13} className="text-[var(--text-muted)]" />
                            <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">{skill.name}</span>
                          </div>
                          <span className="text-[10px] font-mono text-[var(--text-muted)]">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + ci * 0.05 + si * 0.04, ease: "easeOut" }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
