"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, MapPin } from "lucide-react";
import { timeline } from "@/data/portfolio";

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemV = {
  hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/5 to-transparent dark:via-primary-950/10" />

      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative max-w-4xl mx-auto"
      >
        <motion.div variants={itemV} className="text-center mb-16">
          <span className="text-sm font-mono font-medium text-primary-400 tracking-widest uppercase mb-4 block">
            Journey
          </span>
          <h2 className="section-heading">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subheading">My academic and professional track record.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--border-color)] to-transparent" />

          <div className="space-y-8 md:space-y-12">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              const isEdu = item.type === "education";
              const isCert = item.type === "certification";
              
              const Icon = isEdu ? GraduationCap : isCert ? Award : Briefcase;
              const colorClass = isEdu
                ? "text-blue-400 bg-blue-400/10 border-blue-400/20"
                : isCert
                ? "text-amber-400 bg-amber-400/10 border-amber-400/20"
                : "text-primary-400 bg-primary-400/10 border-primary-400/20";

              return (
                <motion.div
                  key={item.id}
                  variants={itemV}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-8 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center mt-6 md:mt-0 z-10">
                    <motion.div 
                      className={`w-10 h-10 rounded-full border-4 border-[var(--bg-primary)] flex items-center justify-center ${colorClass}`}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      <Icon size={16} />
                    </motion.div>
                  </div>

                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-0 ${isEven ? "md:pr-12 text-left md:text-right" : "md:pl-12 text-left"}`}>
                    <motion.div
                      className="glass-card p-6 md:p-8 hover-glow group transition-all"
                      whileHover={{ y: -5 }}
                    >
                      <div className={`flex items-center gap-2 mb-3 ${isEven ? "md:justify-end" : "justify-start"}`}>
                        <span className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded border ${colorClass}`}>
                          {item.type}
                        </span>
                        {item.current && (
                          <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded border text-green-400 bg-green-400/10 border-green-400/20">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-display font-bold text-[var(--text-primary)] mb-1 group-hover:text-primary-400 transition-colors">
                        {item.title}
                      </h3>
                      
                      <div className={`flex flex-col gap-1 mb-4 text-sm font-medium text-[var(--text-secondary)] ${isEven ? "md:items-end" : "items-start"}`}>
                        <span>{item.organization}</span>
                        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-mono">
                          <span>{item.period}</span>
                          {item.location && (
                            <span className="flex items-center gap-1">
                              <MapPin size={12} /> {item.location}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                        {item.description}
                      </p>

                      {item.highlights && (
                        <ul className={`text-sm text-[var(--text-secondary)] space-y-2 mb-5 ${isEven ? "md:text-right" : "text-left"}`}>
                          {item.highlights.map((highlight, i) => (
                            <li key={i} className={`flex items-start gap-2 ${isEven ? "md:flex-row-reverse" : ""}`}>
                              <span className="text-primary-400 mt-1">•</span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.skills && (
                        <div className={`flex flex-wrap gap-1.5 ${isEven ? "md:justify-end" : "justify-start"}`}>
                          {item.skills.map((skill) => (
                            <span key={skill} className="px-2 py-1 text-[10px] font-mono rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] group-hover:border-primary-500/30 transition-colors">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
