"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

const staticResponses = [
  "I'm Nanda Varma — a Full-Stack Engineer who loves building AI-integrated products. I work with Next.js, TypeScript, and everything in the modern web stack!",
  "I've worked on RAG pipelines, LLM-powered interfaces, and scalable generative AI features. Ask me anything about my projects!",
  "My tech stack includes Next.js, React, TypeScript, Node.js, Python, and various AI/ML frameworks. I'm always exploring new technologies.",
  "I'm based in Hyderabad, India and I'm always open to discussing new projects and creative ideas. Feel free to reach out!",
  "I specialize in building AI-integrated products and delivering production-ready applications. My focus is on creating seamless user experiences powered by cutting-edge technology.",
  "I'm passionate about the intersection of AI and web development. I believe in building products that are not just functional, but delightful to use.",
  "I have experience with RAG (Retrieval-Augmented Generation) systems, helping businesses leverage their data with LLM-powered solutions.",
  "Thanks for your curiosity! I'd love to connect — feel free to drop me an email at nandavarma84@gmail.com or find me on LinkedIn.",
];

let responseIndex = 0;

// ── Sparkle AI Icon ──
const SparkleIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3v1m0 16v1m-8-9H3m18 0h-1m-2.636-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707" />
    <path d="M12 8l1.5 3.5L17 13l-3.5 1.5L12 18l-1.5-3.5L7 13l3.5-1.5L12 8z" />
  </svg>
);

// ── Send Icon ──
const SendIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2L11 13" />
    <path d="M22 2L15 22L11 13L2 9L22 2Z" />
  </svg>
);

// ── Typing Indicator ──
const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="flex items-center gap-1 px-4 py-3 rounded-2xl rounded-bl-sm w-fit"
    style={{
      background: "rgba(22, 22, 31, 0.8)",
      border: "1px solid rgba(255, 255, 255, 0.06)",
    }}
  >
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="block h-2 w-2 rounded-full"
        style={{ background: "var(--coral)" }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
        transition={{
          duration: 0.8,
          delay: i * 0.15,
          repeat: Infinity,
        }}
      />
    ))}
  </motion.div>
);

// ── Chat Modal ──
function ChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hey there! 👋 I'm Nanda's AI assistant. Ask me anything about his skills, experience, or projects!",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Focus input after modal animation
    const timer = setTimeout(() => inputRef.current?.focus(), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: Date.now(),
      text: trimmed,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        text: staticResponses[responseIndex % staticResponses.length],
        sender: "bot",
      };
      responseIndex++;
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  }, [input, isTyping]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-60 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ backdropFilter: "blur(0px)" }}
        animate={{ backdropFilter: "blur(12px)" }}
        exit={{ backdropFilter: "blur(0px)" }}
        className="absolute inset-0"
        style={{ background: "rgba(5, 5, 10, 0.75)" }}
      />

      {/* Modal Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex flex-col w-full max-w-lg rounded-3xl overflow-hidden"
        style={{
          height: "min(680px, calc(100dvh - 2rem))",
          background: "linear-gradient(165deg, rgba(18, 18, 28, 0.95) 0%, rgba(10, 10, 18, 0.98) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow:
            "0 0 60px rgba(255, 107, 107, 0.08), 0 25px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          <div className="flex items-center gap-3">
            {/* AI Avatar */}
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                background: "linear-gradient(135deg, var(--coral) 0%, var(--coral-dark) 100%)",
                boxShadow: "0 0 20px rgba(255, 107, 107, 0.3)",
              }}
            >
              <SparkleIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3
                className="text-base font-semibold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Chat with Nanda
              </h3>
              <div className="flex items-center gap-1.5">
                <span
                  className="block h-1.5 w-1.5 rounded-full"
                  style={{ background: "#4ade80" }}
                />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  AI Assistant Online
                </span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl cursor-pointer transition-colors duration-200"
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
            aria-label="Close chat"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M11 3L3 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M3 3L11 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-5 py-4 chat-scrollbar" style={{ minHeight: 0 }}>
          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === "user" ? "rounded-br-sm" : "rounded-bl-sm"
                    }`}
                    style={
                      msg.sender === "user"
                        ? {
                            background: "linear-gradient(135deg, var(--coral) 0%, var(--coral-dark) 100%)",
                            color: "white",
                            boxShadow: "0 4px 15px rgba(255, 107, 107, 0.2)",
                          }
                        : {
                            background: "rgba(22, 22, 31, 0.8)",
                            border: "1px solid rgba(255, 255, 255, 0.06)",
                            color: "var(--text-secondary)",
                          }
                    }
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Bar */}
        <div
          className="shrink-0 px-4 py-4"
          style={{
            background: "rgba(255, 255, 255, 0.02)",
            borderTop: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          <div
            className="flex items-center gap-2 rounded-2xl px-4 py-2 transition-all duration-300"
            style={{
              background: "rgba(22, 22, 31, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent text-sm text-white placeholder:text-text-muted outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="flex h-9 w-9 items-center justify-center rounded-xl cursor-pointer transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                background: input.trim() && !isTyping
                  ? "linear-gradient(135deg, var(--coral) 0%, var(--coral-dark) 100%)"
                  : "rgba(255, 255, 255, 0.05)",
                color: "white",
                boxShadow: input.trim() && !isTyping ? "0 0 15px rgba(255, 107, 107, 0.3)" : "none",
              }}
            >
              <SendIcon />
            </motion.button>
          </div>

          <p
            className="mt-2 text-center text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            AI responses are pre-configured • Full AI coming soon
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Desktop Card ──
function DesktopCard({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.2, type: "spring", stiffness: 100 }}
      className="hidden lg:flex flex-col"
    >
      <div
        className="group relative overflow-hidden rounded-3xl p-px transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,107,107,0.15)]"
        style={{
          background: "linear-gradient(135deg, rgba(255, 107, 107, 0.2) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 107, 107, 0.1) 100%)",
        }}
      >
        <div
          className="rounded-3xl p-8"
          style={{
            background: "linear-gradient(165deg, rgba(18, 18, 28, 0.9) 0%, rgba(12, 12, 20, 0.95) 100%)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Decorative gradient corner */}
          <div
            className="absolute top-0 right-0 h-32 w-32 opacity-20 blur-[60px]"
            style={{ background: "var(--coral)" }}
          />

          {/* AI Badge */}
          <div className="mb-6 flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                background: "linear-gradient(135deg, rgba(255, 107, 107, 0.15) 0%, rgba(255, 107, 107, 0.05) 100%)",
                border: "1px solid rgba(255, 107, 107, 0.2)",
              }}
            >
              <SparkleIcon className="h-4 w-4 text-coral" />
            </div>
            <span
              className="text-xs font-medium tracking-wider uppercase"
              style={{ color: "var(--coral)" }}
            >
              AI Powered
            </span>
          </div>

          {/* Title */}
          <h3
            className="mb-3 text-2xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Chat with{" "}
            <span className="gradient-text">Nanda</span>
          </h3>

          {/* Description */}
          <p
            className="mb-8 text-sm leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Have any questions about me? My AI assistant knows everything about my work, skills, and experience.
          </p>

          {/* Decorative chat preview */}
          <div className="mb-6 space-y-2.5">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8 }}
              className="flex justify-start"
            >
              <div
                className="rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs"
                style={{
                  background: "rgba(22, 22, 31, 0.8)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  color: "var(--text-secondary)",
                  maxWidth: "85%",
                }}
              >
                What technologies do you work with?
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.2 }}
              className="flex justify-end"
            >
              <div
                className="rounded-2xl rounded-br-sm px-4 py-2.5 text-xs"
                style={{
                  background: "linear-gradient(135deg, var(--coral) 0%, var(--coral-dark) 100%)",
                  color: "white",
                  maxWidth: "85%",
                  boxShadow: "0 4px 15px rgba(255, 107, 107, 0.15)",
                }}
              >
                Next.js, TypeScript, Python, RAG & more! ✨
              </div>
            </motion.div>
          </div>

          {/* CTA Button — styled as fake input */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpen}
            className="group/btn relative w-full rounded-2xl px-4 py-3.5 text-left cursor-pointer transition-all duration-300 hover:border-[rgba(255,107,107,0.3)]"
            style={{
              background: "rgba(22, 22, 31, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <span className="flex items-center gap-2">
              <SparkleIcon className="h-4 w-4 shrink-0 text-coral" />
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                Ask me something
              </span>
              <span className="chat-blink-cursor" />
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Mobile Floating Button ──
function MobileFloatingButton({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 20 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onOpen}
      className="fixed bottom-6 right-6 z-50 flex lg:hidden items-center gap-2.5 rounded-full px-5 py-3.5 cursor-pointer"
      style={{
        background: "linear-gradient(135deg, var(--coral) 0%, var(--coral-dark) 100%)",
        boxShadow:
          "0 0 30px rgba(255, 107, 107, 0.3), 0 10px 25px rgba(0, 0, 0, 0.3)",
      }}
      aria-label="Talk to Nanda"
    >
      <SparkleIcon className="h-4 w-4 text-white" />
      <span className="text-sm font-semibold text-white whitespace-nowrap">
        Talk to Nanda
      </span>
    </motion.button>
  );
}

// ── Custom event for cross-component communication ──
const CHAT_OPEN_EVENT = "nanda-chat-open";

function dispatchChatOpen() {
  window.dispatchEvent(new CustomEvent(CHAT_OPEN_EVENT));
}

// ── Main Export ──
export default function ChatWithNanda({ variant = "full" }: { variant?: "card" | "full" }) {
  const [isOpen, setIsOpen] = useState(false);

  // Listen for open events from the card variant
  useEffect(() => {
    if (variant !== "full") return;
    const handler = () => setIsOpen(true);
    window.addEventListener(CHAT_OPEN_EVENT, handler);
    return () => window.removeEventListener(CHAT_OPEN_EVENT, handler);
  }, [variant]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (variant === "card") {
    // Rendered inside HeroSection — only the desktop card, dispatches event to open modal
    return <DesktopCard onOpen={dispatchChatOpen} />;
  }

  // Rendered at page level — mobile FAB + modal
  return (
    <>
      <MobileFloatingButton onOpen={() => setIsOpen(true)} />
      <AnimatePresence>
        {isOpen && <ChatModal onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
