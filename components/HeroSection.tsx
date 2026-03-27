"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode, useState, useEffect } from "react";
import dynamic from "next/dynamic";

const HeroFlowCanvas = dynamic(() => import("./HeroFlowCanvas"), {
  ssr: false,
});
const GarudaCanvas = dynamic(() => import("./GarudaCanvas"), {
  ssr: false,
});

interface HeroSectionProps {
  onMenuOpen: () => void;
  chatCard?: ReactNode;
}

const ROLES = [
  "Full-Stack Engineer",
  "AI Engineer",
  "Generative AI Expert",
  "Creative Developer",
  "Software Engineer",
];

export default function HeroSection({
  onMenuOpen,
  chatCard,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden dot-grid-bg"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Ambient gradient orbs */}
      <div
        className="absolute top-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, var(--coral) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] rounded-full opacity-10 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, var(--coral-light) 0%, transparent 70%)",
        }}
      />

      {/* Header — merged into hero */}
      <header className="relative z-20 flex w-full items-center justify-between px-8 py-8 md:px-16">
        {/* Logo */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="text-white">nanda</span>
          <span style={{ color: "var(--coral)" }}>varma</span>
          <span className="text-white">.</span>
        </motion.a>

        {/* 4-Dot Grid Menu Button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onClick={onMenuOpen}
          className="group relative z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-light)] transition-all duration-300 hover:border-[var(--coral)] hover:coral-glow-sm"
          aria-label="Open navigation menu"
        >
          <div className="grid grid-cols-2 gap-[5px]">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="block h-[5px] w-[5px] rounded-full bg-white transition-colors duration-300 group-hover:bg-[var(--coral)]"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              />
            ))}
          </div>
        </motion.button>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-1 items-center px-8 md:px-16 lg:px-24">
        {/* Flowing constellation particles — desktop only */}
        <div
          className="hidden lg:block absolute inset-0 overflow-hidden"
          style={{ pointerEvents: "none", zIndex: 0 }}
        >
          <HeroFlowCanvas />
        </div>
        
        {/* Dynamic Roaming Garuda Serpent — desktop only */}
        <div
          className="hidden lg:block absolute inset-0 overflow-hidden"
          style={{ pointerEvents: "none", zIndex: 5 }}
        >
          <GarudaCanvas />
        </div>

        <div className="relative grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          {/* Left Column — Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl"
          >
            {/* Greeting tagline */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-[1px] w-12 bg-[var(--coral)]" />
              <span
                className="text-sm font-medium tracking-[0.3em] uppercase"
                style={{ color: "var(--coral)" }}
              >
                Hello, I&apos;m
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-4 text-5xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="text-white">Nanda </span>
              <span className="gradient-text">Varma</span>
            </motion.h1>

            {/* Role */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mb-8 flex flex-wrap items-center gap-x-2 text-xl font-light md:text-2xl lg:text-3xl"
              style={{ color: "var(--text-secondary)" }}
            >
              <span>Creative</span>
              <span className="relative inline-grid items-center justify-items-start">
                <span
                  className="invisible font-medium uppercase tracking-tight"
                  aria-hidden="true"
                >
                  Generative AI Expert
                </span>
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute left-0 top-0 font-medium text-white whitespace-nowrap"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              {/* <span>&amp; AI Enthusiast</span> */}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="mb-12 max-w-xl text-base leading-relaxed md:text-lg"
              style={{ color: "var(--text-muted)" }}
            >
              Experienced in building AI-integrated products, RAG pipelines, and
              LLM-powered interfaces. Proficient in Next.js, TypeScript, and
              delivering scalable generative AI features.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 font-medium text-white transition-all duration-300"
                style={{ background: "var(--coral)" }}
              >
                <span className="relative z-10">View My Work</span>
                <svg
                  className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
                {/* Hover glow */}
                <span className="absolute inset-0 bg-coral-dark opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-medium text-white transition-all duration-300 hover:border-[var(--coral)] hover:text-[var(--coral)] hover:shadow-[0_0_20px_rgba(255,107,107,0.2)]"
                style={{
                  background: "rgba(255, 255, 255, 0.08)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                Let&apos;s Talk
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column — Chat Card (desktop only) */}
          <div className="hidden lg:block w-[380px] relative">
            <div className="relative z-10 drop-shadow-[0_0_30px_rgba(255,107,107,0.1)]">
              {chatCard}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Scroll
          </span>
          <div
            className="h-10 w-[1px]"
            style={{
              background:
                "linear-gradient(to bottom, var(--coral), transparent)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
