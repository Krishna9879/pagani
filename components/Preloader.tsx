"use client";

import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  progress: number; // 0-100
  isComplete: boolean;
}

export default function Preloader({ progress, isComplete }: PreloaderProps) {
  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-[#080808] flex flex-col items-center justify-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[20px] border-l-transparent border-r-transparent border-b-pagani-gold" />
            <span className="font-orbitron font-bold text-2xl tracking-[0.3em] text-white uppercase">
              Pagani
            </span>
          </motion.div>

          {/* Progress bar container */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.8 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-64 md:w-80"
          >
            {/* Track */}
            <div className="h-[1px] bg-white/10 relative overflow-hidden rounded-full">
              {/* Fill */}
              <motion.div
                className="absolute inset-y-0 left-0 bg-pagani-gold"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.15, ease: "linear" }}
              />
            </div>

            {/* Percentage + label */}
            <div className="flex justify-between mt-4">
              <span className="font-orbitron text-[9px] tracking-[0.3em] text-white/30 uppercase">
                Loading Experience
              </span>
              <span className="font-orbitron text-[11px] tracking-wider text-pagani-gold tabular-nums">
                {Math.round(progress)}%
              </span>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 font-orbitron text-[8px] tracking-[0.5em] text-white/15 uppercase"
          >
            Zonda R — Track Edition
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
