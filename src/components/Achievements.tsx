"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardV = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, type: "spring" as const, stiffness: 300 } },
};

export default function Achievements() {
  return (
    <section className="relative section-padding overflow-hidden">
      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative max-w-6xl mx-auto"
      >
        <motion.div variants={cardV} className="text-center mb-14">
          <h2 className="section-heading">Milestones & <span className="gradient-text">Achievements</span></h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((ach) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={ach.id}
                variants={cardV}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card p-6 flex flex-col items-center text-center group hover-glow border-[var(--border-color)] hover:border-primary-500/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-5 group-hover:bg-primary-500/20 group-hover:scale-110 transition-all duration-300">
                  <Icon size={24} className="text-primary-400" />
                </div>
                <h3 className="text-base font-display font-semibold text-[var(--text-primary)] mb-3">{ach.title}</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{ach.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
