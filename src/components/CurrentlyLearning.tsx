"use client";

import { motion } from "framer-motion";
import { currentlyLearning } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemV = {
  hidden: { opacity: 0, x: -30, filter: "blur(5px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function CurrentlyLearning() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-primary-950/5 to-transparent dark:via-primary-950/10" />

      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative max-w-4xl mx-auto"
      >
        <motion.div variants={itemV} className="text-center mb-14">
          <span className="text-sm font-mono font-medium text-primary-400 tracking-widest uppercase mb-4 block">Up Next</span>
          <h2 className="section-heading">Currently <span className="gradient-text">Learning</span></h2>
          <p className="section-subheading">Technologies and concepts I&apos;m actively exploring.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {currentlyLearning.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={itemV}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card p-6 border-[var(--border-color)] group hover:border-primary-500/30 transition-all hover-glow"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center border border-[var(--border-color)] group-hover:bg-primary-500/10 group-hover:border-primary-500/30 transition-all">
                    <Icon size={18} className="text-[var(--text-secondary)] group-hover:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-[var(--text-primary)] mb-1 group-hover:text-primary-400 transition-colors">{item.title}</h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[var(--text-secondary)]">Progress</span>
                    <span className="text-primary-400">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary-600 to-cyber-400 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
