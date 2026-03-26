"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect, useCallback, useMemo } from "react";

const projects = [
  {
    title: "Gitserve - AI Code Intelligence Platform",
    shortTitle: "GITSERVE",
    category: "Full-Stack / AI",
    description:
      "Built a RAG pipeline over public GitHub repositories using file-level embeddings and vector similarity search for natural language code chat.",
    tech: ["Next.js", "Groq API", "pgvector", "Supabase"],
    image: "/images/gitserve.png",
    liveUrl: "https://gitserve-tools.vercel.app/",
    githubUrl: "https://github.com/Nandavarma/Gitserve",
  },
  {
    title: "Vesuvio - Food Delivery",
    shortTitle: "VESUVIO",
    category: "Full-Stack",
    description:
      "Engineered a responsive food ordering platform connected to an Express.js backend with Supabase Auth.",
    tech: ["React.js", "Redux", "Framer Motion", "Express.js"],
    image: "/images/vesuvio.png",
    liveUrl: "https://vesuvio-in.vercel.app/",
    githubUrl: "https://github.com/Nandavarma/vesuvio",
  },
  {
    title: "Acme Dashboard",
    shortTitle: "ACME DASHBOARD",
    category: "Frontend",
    description:
      "Built a responsive admin dashboard with interactive charts, theme customization, and efficient handling of large datasets.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    image: "/images/acme.png",
    liveUrl: "https://acme-dashboard-nextjs1.vercel.app/",
    githubUrl: "https://github.com/Nandavarma/Acme-dashboard",
  },
  {
    title: "Project Four",
    shortTitle: "PROJECT FOUR",
    category: "Coming Soon",
    description: "Details coming soon — a new project is on its way.",
    tech: ["TBD"],
    image: "/images/gitserve.png",
    liveUrl: "#",
    githubUrl: "#",
  },
];

/* ──────────────────────────────────
   Project Card (used in both layouts)
   ────────────────────────────────── */
function ProjectCard({
  project,
  index,
  cardRef,
  onActive,
}: {
  project: (typeof projects)[number];
  index: number;
  cardRef?: (el: HTMLDivElement | null) => void;
  onActive?: (index: number) => void;
}) {
  const localRef = useRef<HTMLDivElement>(null);

  // Sync the local ref to the parent's cardRef callback
  useEffect(() => {
    if (cardRef) {
      cardRef(localRef.current);
    }
  }, [cardRef]);

  // 100% reliable tracking: when any part of this card is in the middle 20% of the screen, it becomes active.
  const isCentered = useInView(localRef, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (isCentered && onActive) {
      onActive(index);
    }
  }, [isCentered, index, onActive]);

  return (
    <motion.div
      ref={localRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group"
    >
      <div className="glass-card relative overflow-hidden rounded-2xl transition-all duration-500 hover:border-[rgba(255,107,107,0.3)]">
        {/* Image area */}

        <div
          className="relative aspect-[16/10] w-full overflow-hidden"
          style={{ background: "var(--bg-tertiary)" }}
        >
          {/* Placeholder — replace src with real screenshot later */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* <div
              className="flex h-20 w-20 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110"
              style={{ background: "rgba(255,107,107,0.12)" }}
            >
              <svg
                className="h-9 w-9"
                style={{ color: "var(--coral)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div> */}
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Category badge */}
          <span
            className="absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-medium"
            style={{
              background: "rgba(255,107,107,0.2)",
              color: "var(--coral-light)",
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <h3 className="mb-2 text-xl font-bold text-white">{project.title}</h3>
          <p
            className="mb-5 text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="mb-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 text-xs"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-muted)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:brightness-110"
              style={{ background: "var(--coral)" }}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Live Link
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-[var(--coral)] hover:text-[var(--coral)]"
              style={{ borderColor: "var(--border-light)" }}
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────
   Main Section
   ────────────────────────────────── */
export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Stable ref array to prevent React from unmounting standard inline refs
  const refCallbacks = useMemo(() => {
    return projects.map((_, i) => (el: HTMLDivElement | null) => {
      cardRefs.current[i] = el;
    });
  }, []);

  // Bulletproof scroll-spy: Highlights whichever card intersects the vertical center of the screen
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const viewportCenter = window.innerHeight / 2;
          let newActiveIndex = activeIndex;

          cardRefs.current.forEach((card, index) => {
            if (!card) return;
            const rect = card.getBoundingClientRect();

            // Check if the vertical center of the screen falls anywhere inside this card
            if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
              newActiveIndex = index;
            }
          });

          if (newActiveIndex !== activeIndex) {
            setActiveIndex(newActiveIndex);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount to set initial correct index
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  const handleActive = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 px-8 md:px-16 lg:px-24"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Background glow isolated to prevent overflow-hidden from breaking sticky children */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full opacity-5 blur-[150px]"
          style={{ background: "var(--coral)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span
            className="mb-4 block text-sm font-medium tracking-[0.3em] uppercase"
            style={{ color: "var(--coral)" }}
          >
            Projects
          </span>
          <h2
            className="text-4xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Selected <span className="gradient-text">works</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* ── DESKTOP: Sidebar + Cards ────────────── */}
        <div className="hidden lg:grid lg:grid-cols-[340px_1fr] lg:gap-10 items-start">
          {/* Sticky sidebar */}
          <div className="relative h-full">
            <div className="sticky top-0 flex h-screen w-full items-center">
              <nav className="w-full">
                <ul className="space-y-6">
                  {projects.map((p, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <li key={p.shortTitle}>
                        <button
                          onClick={() => {
                            cardRefs.current[i]?.scrollIntoView({
                              behavior: "smooth",
                              block: "center",
                            });
                          }}
                          className="project-nav-item flex items-center gap-3 text-left transition-all duration-300 cursor-pointer"
                        >
                          {/* Dash indicator */}
                          <span
                            className="inline-block h-[2px] transition-all duration-300"
                            style={{
                              width: isActive ? 36 : 12,
                              background: isActive
                                ? "var(--coral)"
                                : "var(--border-light)",
                            }}
                          />
                          <span
                            className="text-sm font-bold tracking-[0.15em] uppercase transition-all duration-300"
                            style={{
                              color: isActive
                                ? "var(--text-primary)"
                                : "var(--text-muted)",
                              fontSize: isActive ? "1.4rem" : "1rem",
                              opacity: isActive ? 1 : 0.5,
                            }}
                          >
                            {p.shortTitle}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>

          {/* Scrollable cards column */}
          <div className="space-y-[15vh]">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                cardRef={refCallbacks[index]}
              />
            ))}
          </div>
        </div>

        {/* ── MOBILE / SMALL TABLET: Cards only ───── */}
        <div className="lg:hidden mt-12 space-y-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
