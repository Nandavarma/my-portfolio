"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Full-Stack Engineer",
    company: "Symfor Pvt. Ltd.",
    period: "Sep 2025 — Feb 2026",
    description:
      "Delivered production features across 4+ products, integrated AI voice agent UI with real-time backend APIs, and architected reusable component libraries.",
    tags: ["Next.js", "Express.js", "AI Integration", "React"],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative overflow-hidden py-32 px-8 md:px-16 lg:px-24"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="mb-4 block text-sm font-medium tracking-[0.3em] uppercase"
            style={{ color: "var(--coral)" }}
          >
            Experience
          </span>
          <h2 className="text-4xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
            Where I&apos;ve{" "}
            <span className="gradient-text">worked</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* Experience Stages */}
        <div className="relative mt-12 w-full flex flex-col gap-12 md:gap-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2, type: "spring", stiffness: 100 }}
              className="group flex flex-col md:flex-row gap-6 md:gap-12"
            >
              {/* Stage Indicator Column */}
              <div className="flex flex-col items-center">
                {/* Stage Number */}
                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--coral)]/20 bg-[rgba(10,10,15,0.6)] shadow-[0_0_20px_rgba(255,107,107,0.1)] backdrop-blur-md transition-all duration-500 group-hover:border-[var(--coral)]/50 group-hover:shadow-[0_0_40px_rgba(255,107,107,0.2)] md:h-20 md:w-20 cursor-default">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--coral)]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 md:text-3xl" style={{ fontFamily: "var(--font-display)" }}>
                    0{index + 1}
                  </span>
                </div>
                
                {/* Connecting Line (hidden on mobile, visible on desktop) */}
                {index !== experiences.length - 1 && (
                  <div className="hidden md:block w-[2px] flex-1 bg-gradient-to-b from-[var(--coral)]/30 via-[var(--coral)]/10 to-transparent my-6" />
                )}
              </div>

              {/* Glassmorphic Card */}
              <div className="flex-1">
                <div className="group/card relative h-full overflow-hidden rounded-3xl p-px transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,107,107,0.15)]">
                  {/* Animated subtle border gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--coral)]/80 via-purple-500/40 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
                  
                  {/* Card Background Container */}
                  <div 
                    className="relative flex h-full w-full flex-col justify-between rounded-3xl p-8 sm:p-10"
                    style={{
                      background: "rgba(10, 10, 15, 0.6)",
                      backdropFilter: "blur(24px)",
                      WebkitBackdropFilter: "blur(24px)",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                    }}
                  >
                    {/* Ambient Glow behind the content */}
                    <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[var(--coral)]/10 blur-[60px] transition-all duration-500 group-hover/card:bg-[var(--coral)]/20 shadow-[0_0_100px_rgba(255,107,107,0.2)]" />
                    
                    <div className="relative z-10">
                      {/* Period & Company badge */}
                      <div className="mb-6 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center rounded-full border border-[var(--coral)]/30 bg-[var(--coral)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--coral)] shadow-[0_0_10px_rgba(255,107,107,0.1)] transition-colors duration-300 group-hover/card:border-[var(--coral)]/50 group-hover/card:bg-[var(--coral)]/20">
                          {exp.period}
                        </span>
                        <span className="text-sm font-medium tracking-wide text-white/50 transition-colors duration-300 group-hover/card:text-white/80">
                          {exp.company}
                        </span>
                      </div>
                      
                      {/* Role */}
                      <h3 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl transition-transform duration-300 group-hover/card:translate-x-1" style={{ fontFamily: "var(--font-display)" }}>
                        {exp.role}
                      </h3>
                      
                      {/* Description */}
                      <p className="mb-8 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                        {exp.description}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag, i) => (
                          <span
                            key={tag}
                            className="rounded-xl border border-white/5 bg-white/5 px-4 py-2 text-xs font-medium text-[var(--text-muted)] transition-all duration-300 hover:scale-105 group-hover/card:border-[var(--coral)]/20 group-hover/card:text-white/90 group-hover/card:bg-white/10"
                            style={{ transitionDelay: `${i * 50}ms` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
