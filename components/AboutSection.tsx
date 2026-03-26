"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden py-32 px-8 md:px-16 lg:px-24"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 h-40 w-40 opacity-10"
        style={{ background: "radial-gradient(circle at top right, var(--coral), transparent 70%)" }}
      />

      <div className="mx-auto max-w-6xl">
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
            About Me
          </span>
          <h2 className="text-4xl font-bold md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
            Turning ideas into{" "}
            <span className="gradient-text">digital reality</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        <div className="grid gap-16 md:grid-cols-2">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="mb-6 text-base leading-relaxed md:text-lg" style={{ color: "var(--text-secondary)" }}>
              I&apos;m a Full-Stack Engineer with a B.Tech in Computer Science from JNTU Hyderabad. I specialize in building scalable frontend systems and integrating generative AI features using tools like Next.js, TypeScript, and the Groq API.
            </p>
            <p className="mb-8 text-base leading-relaxed md:text-lg" style={{ color: "var(--text-secondary)" }}>
              Beyond coding, I enjoy solving complex algorithmic challenges and have solved over 140 LeetCode problems, participating actively in competitive programming platforms like CodeChef and Codeforces.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: "140+", label: "LeetCode Solved" },
                { number: "4+", label: "Products Delivered" },
                { number: "7.39", label: "CGPA" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold md:text-4xl" style={{ color: "var(--coral)" }}>
                    {stat.number}
                  </div>
                  <div className="mt-1 text-xs tracking-wide" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image / Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              {/* Placeholder avatar area */}
              <div
                className="relative h-80 w-72 overflow-hidden rounded-2xl md:h-96 md:w-80"
                style={{ background: "var(--bg-tertiary)" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full"
                      style={{ background: "var(--coral)", opacity: 0.2 }}
                    >
                      <svg className="h-12 w-12" style={{ color: "var(--coral)" }} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                      Photo placeholder
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative border */}
              <div
                className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2"
                style={{ borderColor: "var(--coral)", opacity: 0.2 }}
              />

              {/* Floating badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="glass-card absolute -bottom-6 -left-6 rounded-xl px-5 py-3"
              >
                <div className="text-sm font-semibold text-white">Open to Work</div>
                <div className="flex items-center gap-1 text-xs" style={{ color: "var(--coral)" }}>
                  <span className="inline-block h-2 w-2 rounded-full bg-[var(--coral)] animate-pulse" />
                  Available
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
