"use client";

import { Mail, Heart, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { useState, useEffect } from "react";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-shadow"
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="relative border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
            {/* Logo */}
            <div>
              <a href="#home" className="text-xl font-display font-bold tracking-tight group inline-flex items-center gap-1.5">
                <span className="text-[var(--text-primary)]">{personalInfo.firstName}</span>
                <span className="gradient-text">.dev</span>
              </a>
              <p className="text-sm text-[var(--text-muted)] mt-2">
                Building secure, scalable systems.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-3">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-primary-400 hover:border-primary-500/30 transition-all hover-glow"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                aria-label="GitHub"
              >
                <GithubIcon width={18} height={18} />
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-primary-400 hover:border-primary-500/30 transition-all hover-glow"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                aria-label="LinkedIn"
              >
                <LinkedinIcon width={18} height={18} />
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-primary-400 hover:border-primary-500/30 transition-all hover-glow"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Email"
              >
                <Mail size={18} />
              </motion.a>
            </div>

            {/* Copyright */}
            <div className="md:text-right">
              <p className="text-sm text-[var(--text-muted)] flex items-center justify-center md:justify-end gap-1.5">
                © {new Date().getFullYear()} {personalInfo.firstName} {personalInfo.lastName}. Made with
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  <Heart size={14} className="text-red-400 fill-red-400" />
                </motion.div>
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 opacity-60">
                Built with Next.js, Tailwind CSS & Framer Motion
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
