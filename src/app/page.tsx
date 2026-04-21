"use client";

import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import SecurityLabs from "@/components/SecurityLabs";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import GitHubStats from "@/components/GitHubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <SecurityLabs />
        <Experience />
        <Achievements />
        <CurrentlyLearning />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
