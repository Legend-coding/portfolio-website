"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Mail, ChevronRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personalInfo } from "@/data/portfolio";

function useTypingEffect(texts: string[], speed = 80, deleteSpeed = 40, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, display.length + 1));
        if (display.length === current.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setDisplay(current.slice(0, display.length - 1));
        if (display.length === 0) { setDeleting(false); setIdx((p) => (p + 1) % texts.length); }
      }
    }, deleting ? deleteSpeed : speed);
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, texts, speed, deleteSpeed, pause]);

  return display;
}

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.typingTexts);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.95]);

  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${(i * 3.33) % 100}%`,
        top: `${(i * 7.1) % 100}%`,
        duration: 5 + (i % 5) * 2,
        delay: (i % 7) * 0.7,
        dist: 80 + (i % 4) * 60,
      })),
    []
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: y1 }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/50 via-dark-950 to-dark-950 dark:from-primary-950/40" />
        <motion.div
          className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-primary-600/20 to-cyber-500/20 blur-[140px]"
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-cyber-500/15 to-primary-500/15 blur-[120px]"
          animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 grid-background" />

        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-1 h-1 rounded-full bg-primary-400/20"
            style={{ left: p.left, top: p.top }}
            animate={{ y: [0, -p.dist], opacity: [0, 0.8, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeOut" }}
          />
        ))}
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity, scale }}
        className="relative z-10 max-w-5xl mx-auto px-4 text-center"
      >
        {/* Availability badge */}
        <motion.div variants={itemVariants} className="mb-8 inline-flex">
          <motion.div
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-full glass border border-green-500/20"
            whileHover={{ scale: 1.05, borderColor: "rgba(74,222,128,0.4)" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            <span className="text-sm font-medium text-green-400/90">{personalInfo.availabilityText}</span>
          </motion.div>
        </motion.div>

        {/* Name */}
        <motion.div variants={itemVariants}>
          <p className="text-base md:text-lg font-medium text-[var(--text-muted)] mb-3 font-display tracking-wide">
            Hi, I&apos;m
          </p>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold font-display mb-5 tracking-tight leading-[1.1]">
          <span className="text-[var(--text-primary)]">{personalInfo.firstName}</span>{" "}
          <span className="gradient-text">{personalInfo.lastName}</span>
        </motion.h1>

        {/* Typing */}
        <motion.div variants={itemVariants} className="h-9 md:h-11 flex items-center justify-center mb-6">
          <span className="text-lg md:text-2xl lg:text-3xl font-display font-medium text-[var(--text-secondary)]">{typedText}</span>
          <span className="inline-block w-0.5 h-6 md:h-8 bg-primary-400 ml-1 animate-blink" />
        </motion.div>

        <motion.p variants={itemVariants} className="text-sm md:text-base text-[var(--text-muted)] max-w-xl mx-auto mb-10 leading-relaxed">
          Building secure, scalable systems and breaking them to make them stronger. Bridging development, cybersecurity & cloud.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          <motion.a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="group flex items-center gap-2 px-5 sm:px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-shadow"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
            <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 px-5 sm:px-6 py-3 glass rounded-xl font-medium text-sm text-[var(--text-primary)] hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail size={15} />
            Hire Me
          </motion.a>
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 sm:px-6 py-3 glass rounded-xl font-medium text-sm text-[var(--text-primary)] hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={15} />
            Resume
          </motion.a>
        </motion.div>

        {/* Socials */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-3">
          {[
            { href: personalInfo.github, icon: <GithubIcon width={18} height={18} />, label: "GitHub" },
            { href: personalInfo.linkedin, icon: <LinkedinIcon width={18} height={18} />, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={18} />, label: "Email" },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.label !== "Email" ? "_blank" : undefined}
              rel={s.label !== "Email" ? "noopener noreferrer" : undefined}
              className="p-2.5 rounded-xl glass text-[var(--text-muted)] hover:text-primary-400 transition-colors"
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.9 }}
              aria-label={s.label}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] text-[var(--text-muted)] tracking-[0.25em] uppercase font-mono">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={14} className="text-[var(--text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
