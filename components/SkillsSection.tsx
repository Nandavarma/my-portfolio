"use client";

import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useCallback } from "react";

/* ──────────────────────────────────
   Skill data with CDN icon URLs
   ────────────────────────────────── */
const skills = [
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
  { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
];

const aiSkills = [
  { name: "RAG Pipelines", desc: "File-level embeddings & vector similarity search for code intelligence" },
  { name: "LLM Integration", desc: "Groq API for chat, summarization & risk narratives" },
  { name: "Prompt Engineering", desc: "Structured prompts for code analysis & security scanning" },
  { name: "Vector Embeddings", desc: "pgvector in Supabase for zero-latency cached retrieval" },
  { name: "AI Voice Agents", desc: "Real-time session management & conversation state rendering" },
];

/* ──────────────────────────────────
   3-D tilt card component
   ────────────────────────────────── */
function SkillCard({
  skill,
  index,
  isInView,
}: {
  skill: (typeof skills)[number];
  index: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 200, damping: 20 });
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 200, damping: 20 });

  // Always compute the glow background (never call hooks conditionally)
  const glowBg = useTransform(
    [glowX, glowY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,107,107,0.15), transparent 60%)`
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }, [mouseX, mouseY]);

  const needsInvert = ["Next.js", "Express"].includes(skill.name);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 600,
        transformStyle: "preserve-3d",
      }}
      className="group relative cursor-pointer"
    >
      <div
        className="skill-card glass-card relative flex flex-col items-center justify-center gap-4 rounded-2xl p-6 transition-all duration-300 hover:border-[rgba(255,107,107,0.25)]"
        style={{ minHeight: 140 }}
      >
        {/* Mouse-following glow — always rendered, visibility toggled via opacity */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
          style={{
            background: glowBg,
            opacity: isHovered ? 0.4 : 0,
          }}
        />

        {/* Icon */}
        <div className="relative z-10 flex h-12 w-12 items-center justify-center transition-transform duration-300 group-hover:scale-110">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={skill.icon}
            alt={skill.name}
            width={44}
            height={44}
            className="object-contain drop-shadow-lg"
            style={{
              filter: needsInvert ? "invert(1)" : undefined,
            }}
          />
        </div>

        {/* Label */}
        <span className="relative z-10 text-xs font-semibold tracking-wide text-white transition-colors duration-300 group-hover:text-coral-light">
          {skill.name}
        </span>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────
   Main Section
   ────────────────────────────────── */
export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative overflow-hidden py-32 px-8 md:px-16 lg:px-24"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Ambient gradient */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full opacity-[0.07] blur-[140px]"
        style={{ background: "var(--coral)" }}
      />

      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span
            className="mb-4 block text-sm font-medium tracking-[0.3em] uppercase"
            style={{ color: "var(--coral)" }}
          >
            My Skills
          </span>
          <h2
            className="text-4xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Technologies I{" "}
            <span className="gradient-text">work with</span>
          </h2>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        {/* Two-column layout: Tech grid + AI box */}
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          {/* Left — Skill Grid */}
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5">
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} isInView={isInView} />
            ))}
          </div>

          {/* Right — AI & Data Skills Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card relative overflow-hidden rounded-2xl p-6 lg:p-8"
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 right-0 h-32 w-32 opacity-10"
              style={{
                background:
                  "radial-gradient(circle at top right, var(--coral), transparent 70%)",
              }}
            />

            <div className="mb-6 flex items-center gap-3">
              {/* Brain icon */}
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: "rgba(255,107,107,0.12)" }}
              >
                <svg
                  className="h-5 w-5"
                  style={{ color: "var(--coral)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5m-4.75-11.396c.251.023.501.05.75.082M12 3v5.714"
                  />
                </svg>
              </div>
              <h3
                className="text-lg font-bold tracking-wide"
                style={{
                  color: "var(--coral)",
                  fontFamily: "var(--font-display)",
                }}
              >
                AI & Data
              </h3>
            </div>

            <div className="space-y-4">
              {aiSkills.map((ai, i) => (
                <motion.div
                  key={ai.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  className="group"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full"
                      style={{ background: "var(--coral)" }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {ai.name}
                      </p>
                      <p
                        className="mt-0.5 text-xs leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {ai.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
