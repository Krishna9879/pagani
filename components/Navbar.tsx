"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-200 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-full flex items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-0 h-0 border-l-[11px] border-r-[11px] border-b-[18px] border-l-transparent border-r-transparent border-b-pagani-gold" />
          <span className="font-orbitron font-bold text-lg md:text-xl tracking-[0.25em] text-pagani-black uppercase">
            Pagani
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center gap-5">
          <div className="hidden md:flex flex-col items-end">
            <span className="font-orbitron text-lg font-bold text-pagani-black tracking-wider">
              € 1,500,000
            </span>
            <span className="text-[9px] text-gray-400 tracking-widest uppercase">
              Inclusive of applicable taxes
            </span>
          </div>
          <button className="bg-pagani-gold text-pagani-black px-6 py-2.5 uppercase tracking-[0.15em] text-[10px] font-bold hover:bg-bright-gold transition-colors duration-300 cursor-pointer">
            Inquire Now
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
