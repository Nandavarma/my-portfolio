"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const contactLinks = [
  {
    label: "Email",
    value: "nandavarma84@gmail.com",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Hyderabad, India",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nanda-varma",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden py-32 px-8 md:px-16 lg:px-24"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Background decorations */}
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full opacity-10 blur-[120px]"
        style={{ background: "var(--coral)" }}
      />
      <div className="absolute top-0 right-0 h-60 w-60 rounded-full opacity-5 blur-[100px]"
        style={{ background: "var(--coral-light)" }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-[0.3em] uppercase"
            style={{ color: "var(--coral)" }}
          >
            Get In Touch
          </span>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            Let&apos;s build something{" "}
            <span className="gradient-text">amazing</span>{" "}
            together
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            I&apos;m always open to discussing new projects, creative ideas, or opportunities
            to be part of your vision.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <a
            href="mailto:nandavarma84@gmail.com"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-10 py-5 text-lg font-semibold text-white transition-all duration-300"
            style={{ background: "var(--coral)" }}
          >
            <span className="relative z-10">Say Hello</span>
            <svg
              className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:rotate-12"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="absolute inset-0 bg-[var(--coral-dark)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </a>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {contactLinks.map((link, index) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="glass-card group rounded-xl p-6 text-center transition-all duration-300 hover:border-[var(--coral)]/20"
            >
              <div
                className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-[rgba(255,107,107,0.15)]"
                style={{ background: "rgba(255,107,107,0.1)", color: "var(--coral)" }}
              >
                {link.icon}
              </div>
              <div className="text-xs font-medium tracking-wider uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                {link.label}
              </div>
              <div className="mt-1 text-sm font-medium text-white">{link.value}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
