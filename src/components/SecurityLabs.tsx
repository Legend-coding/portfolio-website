"use client";

import { motion } from "framer-motion";
import { Terminal, Shield } from "lucide-react";
import { securityLabs } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const itemV = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};
const cardV = {
  hidden: { opacity: 0, x: -30, filter: "blur(5px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.5 } },
};

export default function SecurityLabs() {
  return (
    <section id="security" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-50" />
      
      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative max-w-6xl mx-auto"
      >
        <motion.div variants={itemV} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 mb-4">
            <Shield size={14} />
            <span className="text-xs font-mono font-bold tracking-wider uppercase">Security Research</span>
          </div>
          <h2 className="section-heading">Offensive <span className="text-red-400">Security Labs</span></h2>
          <p className="section-subheading">Practical research, vulnerability analysis, and penetration testing methodologies.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {securityLabs.map((lab, i) => {
            const Icon = lab.icon;
            const severityColor = 
              lab.severity === "Critical" ? "text-red-400 border-red-500/30 bg-red-500/10" :
              lab.severity === "High" ? "text-orange-400 border-orange-500/30 bg-orange-500/10" :
              lab.severity === "Medium" ? "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" :
              "text-green-400 border-green-500/30 bg-green-500/10";

            return (
              <motion.div
                key={lab.id}
                variants={cardV}
                className="group relative overflow-hidden glass-card p-6 md:p-8 hover-glow border-white/[0.05]"
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, delay: i * 0.1 }}
              >
                {/* Scan line effect */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-scan" />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px]" />
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center">
                        <Icon size={18} className="text-[var(--text-secondary)] group-hover:text-red-400 transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-[var(--text-primary)]">{lab.title}</h3>
                        <span className="text-xs text-[var(--text-muted)] font-mono">{lab.category}</span>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded border ${severityColor}`}>
                      {lab.severity}
                    </span>
                  </div>

                  <div className="bg-[var(--bg-primary)]/50 rounded-lg p-4 font-mono text-xs text-[var(--text-secondary)] mb-5 border border-[var(--border-color)]">
                    <div className="flex items-center gap-2 mb-2 text-[var(--text-muted)] border-b border-[var(--border-color)] pb-2">
                      <Terminal size={12} />
                      <span>root@kali:~# cat analysis.txt</span>
                    </div>
                    <p className="leading-relaxed">{lab.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {lab.techniques.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-[10px] font-mono rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] group-hover:border-red-500/20 transition-colors">
                        {tech}
                      </span>
                    ))}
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
