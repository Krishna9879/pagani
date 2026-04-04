"use client";

import { useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { carData } from "@/data/carData";

// Determines which phase (1, 2, or 3) is active based on scroll progress
function getPhase(progress: number): number {
  if (progress < 0.33) return 1;
  if (progress < 0.66) return 2;
  return 3;
}

const phaseVariants = {
  enter: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeInOut" as const,
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    y: -30,
    transition: {
      duration: 0.35,
      ease: "easeInOut" as const,
    },
  },
};

const childVariants = {
  enter: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
  exit: { opacity: 0, y: -10 },
};

const phases = [
  { num: "01", name: "START" },
  { num: "02", name: "DESIGN" },
  { num: "03", name: "ENGINE" },
];

export default function ZondaExperience({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const [activePhase, setActivePhase] = useState(1);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = getPhase(latest);
    setActivePhase((prev) => (prev !== next ? next : prev));
  });

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">

      {/* ── Top Center Phase Navigation ── */}
      <div className="absolute top-20 left-0 right-0 flex justify-center gap-8 md:gap-12 z-30">
        {phases.map((p, i) => (
          <span
            key={p.name}
            className={`font-orbitron text-[9px] md:text-[10px] tracking-[0.3em] uppercase transition-all duration-500 ${
              activePhase === i + 1
                ? "text-pagani-gold font-bold"
                : "text-gray-400 font-normal"
            }`}
          >
            {p.num} {p.name}
          </span>
        ))}
      </div>

      {/* ── Right SCROLL indicator ── */}
      <div className="absolute right-5 md:right-7 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2">
        <div className="w-[1px] h-8 bg-gray-300/60" />
        <span className="text-[7px] text-gray-400 tracking-[0.35em] uppercase [writing-mode:vertical-lr] rotate-180 font-orbitron">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gray-300/60" />
      </div>

      {/* ── Bottom-right animated phase number ── */}
      <div className="absolute bottom-8 right-10 md:right-14 z-30 flex items-end gap-3">
        <AnimatePresence mode="wait">
          <motion.span
            key={`num-${activePhase}`}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 0.18 }}
            exit={{ y: -15, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-orbitron text-5xl md:text-6xl font-extralight text-gray-500"
          >
            0{activePhase}
          </motion.span>
        </AnimatePresence>
        <div className="w-8 h-[1px] bg-gray-300/40 mb-3" />
      </div>

      {/* ── Bottom-right "Veo" ── */}
      <div className="absolute bottom-5 right-10 md:right-14 z-20">
        <span className="font-sans text-2xl font-light text-gray-300/40 tracking-wide">
          Veo
        </span>
      </div>

      {/* ══════════════════════════════════════════
          PHASE CONTENT — AnimatePresence mode="wait"
          guarantees EXIT finishes before ENTER starts.
          Only ONE phase div is ever in the DOM at a time.
      ══════════════════════════════════════════ */}
      <AnimatePresence mode="wait">

        {/* ── PHASE 1: HERO ── */}
        {activePhase === 1 && (
          <motion.div
            key="hero"
            variants={phaseVariants}
            initial="enter"
            animate="visible"
            exit="exit"
            className="absolute left-8 md:left-14 lg:left-20 bottom-64 md:bottom-72 max-w-lg z-20"
          >
            <motion.p
              variants={childVariants}
              className="text-pagani-gold font-orbitron text-[10px] tracking-[0.25em] font-bold mb-3 uppercase"
            >
              {carData.hero.subtitle}
            </motion.p>
            <motion.h1
              variants={childVariants}
              className="font-orbitron font-extrabold text-[2.6rem] md:text-[4rem] lg:text-[5rem] leading-[0.88] uppercase tracking-tight text-pagani-black mb-4"
            >
              <span className="block">{carData.hero.title[0]}</span>
              <span className="block">{carData.hero.title[1]}</span>
            </motion.h1>
            <motion.p
              variants={childVariants}
              className="font-sans text-sm text-gray-500 mb-5 max-w-xs leading-relaxed"
            >
              {carData.hero.description}
            </motion.p>
            <motion.button
              variants={childVariants}
              className="pointer-events-auto flex items-center gap-3 group cursor-pointer"
            >
              <span className="font-orbitron font-bold text-[10px] tracking-[0.15em] uppercase text-pagani-black group-hover:text-pagani-gold transition-colors duration-300">
                {carData.hero.cta}
              </span>
              <span className="w-7 h-7 rounded-full border border-gray-400 flex items-center justify-center text-gray-400 group-hover:border-pagani-gold group-hover:text-pagani-gold transition-all duration-300 text-xs">
                →
              </span>
            </motion.button>
          </motion.div>
        )}

        {/* ── PHASE 2: DESIGN ── */}
        {activePhase === 2 && (
          <motion.div
            key="design"
            variants={phaseVariants}
            initial="enter"
            animate="visible"
            exit="exit"
            className="absolute left-8 md:left-14 lg:left-20 bottom-64 md:bottom-72 max-w-lg z-20"
          >
            <motion.p
              variants={childVariants}
              className="text-pagani-gold font-orbitron text-[10px] tracking-[0.25em] font-bold mb-3 uppercase"
            >
              {carData.design.subtitle}
            </motion.p>
            <motion.h1
              variants={childVariants}
              className="font-orbitron font-extrabold text-[2.6rem] md:text-[4rem] lg:text-[5.5rem] leading-[0.88] uppercase tracking-tight text-pagani-black mb-4"
            >
              {carData.design.title[0]}
            </motion.h1>
            <motion.p
              variants={childVariants}
              className="font-sans text-sm text-gray-500 mb-5 max-w-sm leading-relaxed whitespace-pre-line"
            >
              {carData.design.description}
            </motion.p>
            <motion.button
              variants={childVariants}
              className="pointer-events-auto flex items-center gap-3 group cursor-pointer"
            >
              <span className="font-orbitron font-bold text-[10px] tracking-[0.15em] uppercase text-pagani-black group-hover:text-pagani-gold transition-colors duration-300">
                {carData.design.cta}
              </span>
              <span className="w-7 h-7 rounded-full border border-gray-400 flex items-center justify-center text-gray-400 group-hover:border-pagani-gold group-hover:text-pagani-gold transition-all duration-300 text-xs">
                →
              </span>
            </motion.button>
          </motion.div>
        )}

        {/* ── PHASE 3: ENGINE ── */}
        {activePhase === 3 && (
          <motion.div
            key="engine"
            variants={phaseVariants}
            initial="enter"
            animate="visible"
            exit="exit"
            className="absolute left-8 md:left-14 lg:left-20 bottom-64 md:bottom-72 max-w-lg z-20"
          >
            <motion.p
              variants={childVariants}
              className="text-pagani-gold font-orbitron text-[10px] tracking-[0.25em] font-bold mb-3 uppercase"
            >
              {carData.engine.subtitle}
            </motion.p>
            <motion.h1
              variants={childVariants}
              className="font-orbitron font-extrabold text-[2.6rem] md:text-[4rem] lg:text-[6rem] leading-[0.88] uppercase tracking-tight text-pagani-black mb-4"
            >
              {carData.engine.title[0]}
            </motion.h1>
            <motion.p
              variants={childVariants}
              className="font-sans text-sm text-gray-500 mb-5 max-w-sm leading-relaxed whitespace-pre-line"
            >
              {carData.engine.description}
            </motion.p>
            <motion.button
              variants={childVariants}
              className="pointer-events-auto flex items-center gap-3 group cursor-pointer"
            >
              <span className="font-orbitron font-bold text-[10px] tracking-[0.15em] uppercase text-pagani-black group-hover:text-pagani-gold transition-colors duration-300">
                {carData.engine.cta}
              </span>
              <span className="w-7 h-7 rounded-full border border-gray-400 flex items-center justify-center text-gray-400 group-hover:border-pagani-gold group-hover:text-pagani-gold transition-all duration-300 text-xs">
                →
              </span>
            </motion.button>
          </motion.div>
        )}

      </AnimatePresence>

      {/* ── ENGINE SPECS — only when phase 3 ── */}
      <AnimatePresence>
        {activePhase === 3 && (
          <motion.div
            key="specs"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.55, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] } }}
            exit={{ opacity: 0, x: 20, transition: { duration: 0.3 } }}
            className="absolute right-8 md:right-16 lg:right-24 top-1/3 flex flex-col items-start gap-4 z-20"
          >
            {carData.engine.specs?.map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.4, delay: 0.2 + i * 0.07 } }}
                className="relative pt-2.5 w-40"
              >
                <div className="absolute top-0 left-0 w-6 h-[1px] bg-pagani-gold/60" />
                <span className="font-orbitron text-xl md:text-2xl text-pagani-black font-light tracking-wider">
                  {spec.value}
                </span>
                <span className="block font-orbitron text-[7px] tracking-[0.3em] text-pagani-gold uppercase mt-0.5 font-bold">
                  {spec.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
