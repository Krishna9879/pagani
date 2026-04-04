"use client";

import { useRef, useState, useCallback } from "react";
import { useScroll, motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import Preloader from "@/components/Preloader";

/* ─── Reusable scroll-triggered reveal ─── */
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Animated counter ─── */
function CountUp({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <span className="tabular-nums">
      {value}
      {suffix && <span className="text-pagani-gold">{suffix}</span>}
    </span>
  );
}

const allSpecs = [
  { label: "Engine", value: "V12 Naturally Aspirated", icon: "⚡" },
  { label: "Displacement", value: "5,987 cc", icon: "◈" },
  { label: "Max Power", value: "750 HP / 551 kW", icon: "⬡" },
  { label: "Max Torque", value: "710 Nm", icon: "↻" },
  { label: "Top Speed", value: "> 350 km/h", icon: "▸" },
  { label: "0–100 km/h", value: "2.7 s", icon: "⏱" },
  { label: "0–200 km/h", value: "6.8 s", icon: "⏱" },
  { label: "Dry Weight", value: "1,070 kg", icon: "△" },
  { label: "Wheelbase", value: "2,730 mm", icon: "↔" },
  { label: "Downforce", value: "750 kg @ top speed", icon: "⇩" },
  { label: "Gearbox", value: "6-speed sequential", icon: "⚙" },
  { label: "Chassis", value: "Carbon-Titanium Monocoque", icon: "⬢" },
];

const heritageItems = [
  {
    year: "1999",
    title: "The Zonda is Born",
    body: "Horacio Pagani unveils the C12 at the Geneva Motor Show — an Italian masterpiece that redefined what a supercar could be.",
  },
  {
    year: "2009",
    title: "The R is Revealed",
    body: "The Zonda R — a track-only evolution pushing the concept to its absolute extreme. Only 15 units ever produced.",
  },
  {
    year: "2013",
    title: "Final Evolution",
    body: "The Zonda Revolución closes the chapter — 800 HP, 6-speed sequential gearbox, and aero drawn from Formula 1.",
  },
];

const features = [
  {
    tag: "Aerodynamics",
    title: "Born from Wind Tunnels",
    body: "Active aero elements generate over 750 kg of downforce at maximum speed, keeping the car planted through the most demanding corners on earth.",
    stat: "750 kg",
    statLabel: "Downforce",
  },
  {
    tag: "Materials",
    title: "Carbon-Titanium Monocoque",
    body: "The tub is crafted from a proprietary carbon-titanium weave — five times stronger than high-grade steel at a fraction of the weight.",
    stat: "5×",
    statLabel: "Stronger than steel",
  },
  {
    tag: "Powertrain",
    title: "Naturally Aspirated V12",
    body: "The 6.0-litre AMG V12 screams to 8,500 rpm. Pure mechanical fury through a 6-speed sequential with sub-50ms shifts.",
    stat: "8,500",
    statLabel: "RPM Redline",
  },
  {
    tag: "Exclusivity",
    title: "Only 15 Were Ever Made",
    body: "Each vehicle hand-assembled over thousands of hours, tested by Horacio Pagani himself before leaving the atelier in Modena.",
    stat: "15",
    statLabel: "Units worldwide",
  },
];

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadComplete, setLoadComplete] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const handleLoadProgress = useCallback((pct: number) => {
    setLoadProgress(pct);
    // Mark complete once 90%+ loaded (hero frames are all in)
    if (pct >= 90 && !loadComplete) {
      setTimeout(() => setLoadComplete(true), 400);
    }
  }, [loadComplete]);

  return (
    <main className="bg-[#e8e8e8] relative">
      <Preloader progress={loadProgress} isComplete={loadComplete} />
      <Navbar />

      {/* ════════ SCROLL SEQUENCE ════════ */}
      <section
        ref={containerRef}
        className="h-[400vh] relative"
        style={{ position: "relative" }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={79}
            imageFolderPath="/images/zonda-sequence"
            onLoadProgress={handleLoadProgress}
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          DARK SECTION — Futuristic editorial content
      ════════════════════════════════════════════════ */}
      <div className="relative z-20 bg-[#080808] overflow-hidden">

        {/* ═══ Ambient glow effects ═══ */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-pagani-gold/[0.03] blur-[120px] pointer-events-none" />
        <div className="absolute top-[60%] right-0 w-[400px] h-[400px] rounded-full bg-pagani-gold/[0.02] blur-[100px] pointer-events-none" />

        {/* ═══ MANIFESTO ═══ */}
        <section className="relative max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-28 text-center">
          <Reveal>
            <div className="inline-block px-5 py-1.5 border border-pagani-gold/20 rounded-full mb-8">
              <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                Track-Only Masterpiece
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-orbitron font-extralight text-4xl md:text-6xl lg:text-7xl text-white tracking-tight mb-8 leading-[1.1]">
              Not a car.
              <br />
              <span className="bg-gradient-to-r from-pagani-gold via-bright-gold to-pagani-gold bg-clip-text text-transparent">
                A philosophy.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-sans text-white/35 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              The Pagani Zonda R was conceived for one purpose alone: absolute
              lap records. Derived from the legendary CLK-GTR racing programme,
              every gram was chosen, every surface sculpted.
            </p>
          </Reveal>
        </section>

        {/* ═══ KEY STATS — Glassmorphism cards ═══ */}
        <section className="max-w-5xl mx-auto px-6 pb-28">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { value: "15", label: "Total Units Produced", sub: "Worldwide" },
              { value: "750", label: "Horsepower", sub: "Naturally Aspirated" },
              { value: "350+", label: "KM/H Top Speed", sub: "Track Verified" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="relative group p-8 md:p-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm hover:border-pagani-gold/30 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden">
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-pagani-gold/[0.05] to-transparent rounded-2xl" />
                  <div className="relative z-10">
                    <p className="font-orbitron text-4xl md:text-5xl font-extralight text-white mb-1 group-hover:text-pagani-gold transition-colors duration-500">
                      <CountUp value={s.value} />
                    </p>
                    <p className="font-orbitron text-[9px] tracking-[0.3em] text-pagani-gold/70 uppercase font-bold mb-1">
                      {s.label}
                    </p>
                    <p className="font-sans text-[11px] text-white/20">
                      {s.sub}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ DIVIDER ═══ */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-pagani-gold/15 to-transparent" />
        </div>

        {/* ═══ HERITAGE TIMELINE ═══ */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-28">
          <Reveal>
            <div className="mb-16">
              <div className="inline-block px-4 py-1 border border-pagani-gold/20 rounded-full mb-5">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Heritage
                </span>
              </div>
              <h2 className="font-orbitron text-3xl md:text-4xl font-light text-white tracking-tight">
                The evolution of an obsession.
              </h2>
            </div>
          </Reveal>

          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-[84px] md:left-[120px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-pagani-gold/20 via-pagani-gold/10 to-transparent hidden md:block" />

            {heritageItems.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.12}>
                <div className="flex gap-8 md:gap-16 group py-8 relative">
                  <div className="shrink-0 w-16 md:w-24 relative">
                    <span className="font-orbitron text-2xl md:text-3xl text-pagani-gold/30 group-hover:text-pagani-gold/80 transition-colors duration-500 font-extralight">
                      {item.year}
                    </span>
                    {/* Timeline dot */}
                    <div className="absolute -right-[25px] md:-right-[17px] top-3 w-2 h-2 rounded-full bg-pagani-gold/30 group-hover:bg-pagani-gold group-hover:shadow-[0_0_12px_rgba(212,175,55,0.5)] transition-all duration-500 hidden md:block" />
                  </div>
                  <div className="flex-1 pb-8 border-b border-white/[0.04] group-hover:border-pagani-gold/15 transition-colors duration-500">
                    <h3 className="font-orbitron text-lg md:text-xl text-white font-light tracking-wide mb-3 group-hover:text-pagani-gold transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="font-sans text-white/25 text-sm leading-relaxed max-w-xl">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ DIVIDER ═══ */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-pagani-gold/15 to-transparent" />
        </div>

        {/* ═══ FEATURES — Cards with stat highlights ═══ */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-28">
          <Reveal>
            <div className="mb-16 text-center">
              <div className="inline-block px-4 py-1 border border-pagani-gold/20 rounded-full mb-5">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Engineering
                </span>
              </div>
              <h2 className="font-orbitron text-3xl md:text-4xl font-light text-white tracking-tight">
                Precision in every detail.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <Reveal key={f.tag} delay={(i % 2) * 0.1}>
                <div className="relative group p-8 md:p-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-pagani-gold/20 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden h-full">
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-pagani-gold/[0.06] to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-6">
                      <span className="font-orbitron text-[9px] tracking-[0.3em] text-pagani-gold uppercase font-bold">
                        {f.tag}
                      </span>
                      <div className="text-right">
                        <span className="font-orbitron text-2xl md:text-3xl font-extralight text-white/80 group-hover:text-pagani-gold transition-colors duration-500">
                          {f.stat}
                        </span>
                        <p className="font-orbitron text-[7px] tracking-[0.2em] text-white/20 uppercase mt-0.5">
                          {f.statLabel}
                        </p>
                      </div>
                    </div>

                    <h3 className="font-orbitron text-xl md:text-2xl font-light text-white tracking-wide mb-4 group-hover:text-pagani-gold transition-colors duration-500">
                      {f.title}
                    </h3>
                    <div className="w-8 h-[1px] bg-pagani-gold/20 group-hover:w-16 group-hover:bg-pagani-gold/40 transition-all duration-500 mb-4" />
                    <p className="font-sans text-white/25 text-sm leading-relaxed mt-auto">
                      {f.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ DIVIDER ═══ */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-pagani-gold/15 to-transparent" />
        </div>

        {/* ═══ FULL SPECS TABLE ═══ */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-28">
          <Reveal>
            <div className="mb-16">
              <div className="inline-block px-4 py-1 border border-pagani-gold/20 rounded-full mb-5">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Specifications
                </span>
              </div>
              <h2 className="font-orbitron text-3xl md:text-4xl font-light text-white tracking-tight">
                Built to no compromise.
              </h2>
            </div>
          </Reveal>

          <div className="rounded-2xl border border-white/[0.06] overflow-hidden bg-white/[0.01]">
            {allSpecs.map((spec, i) => (
              <Reveal key={spec.label} delay={Math.floor(i / 2) * 0.04}>
                <div
                  className={`flex items-center justify-between px-6 md:px-8 py-4.5 group hover:bg-white/[0.03] transition-colors duration-300 ${
                    i < allSpecs.length - 1 ? "border-b border-white/[0.04]" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-pagani-gold/30 text-xs group-hover:text-pagani-gold/60 transition-colors duration-300 w-5">
                      {spec.icon}
                    </span>
                    <span className="font-orbitron text-[9px] tracking-[0.2em] text-white/30 uppercase group-hover:text-white/50 transition-colors duration-300">
                      {spec.label}
                    </span>
                  </div>
                  <span className="font-orbitron text-sm md:text-base text-white/70 font-light group-hover:text-pagani-gold transition-colors duration-300">
                    {spec.value}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ DIVIDER ═══ */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-pagani-gold/15 to-transparent" />
        </div>

        {/* ═══ CTA — Ownership inquiry ═══ */}
        <section className="relative max-w-5xl mx-auto px-6 md:px-12 py-32 md:py-40 text-center overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[500px] rounded-full bg-pagani-gold/[0.04] blur-[100px]" />
          </div>

          <div className="relative z-10">
            <Reveal>
              <div className="inline-block px-5 py-1.5 border border-pagani-gold/20 rounded-full mb-8">
                <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Ownership
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-orbitron font-extralight text-4xl md:text-6xl text-white tracking-tight mb-5">
                Begin the conversation.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="font-sans text-white/30 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-12">
                Pagani does not simply sell automobiles. We create relationships
                with those who share our passion for perfection.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="relative overflow-hidden bg-pagani-gold text-[#080808] px-10 py-4 font-orbitron font-bold text-[10px] tracking-[0.25em] uppercase rounded-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-300 cursor-pointer min-w-[200px] group">
                  <span className="relative z-10">Contact Dealer</span>
                  <div className="absolute inset-0 bg-bright-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
                <button className="border border-white/10 text-white/50 px-10 py-4 font-orbitron text-[10px] tracking-[0.25em] uppercase rounded-lg hover:border-pagani-gold/40 hover:text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] transition-all duration-300 cursor-pointer min-w-[200px]">
                  Download Brochure
                </button>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="font-orbitron text-[9px] tracking-widest text-white/15 uppercase mt-12">
                € 1,500,000 — Inclusive of applicable taxes
              </p>
            </Reveal>
          </div>
        </section>

        {/* ═══ FOOTER ═══ */}
        <footer className="border-t border-white/[0.05]">
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              {/* Brand */}
              <div className="md:col-span-2 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[17px] border-l-transparent border-r-transparent border-b-pagani-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]" />
                  <span className="font-orbitron font-bold text-lg tracking-[0.2em] text-white uppercase">
                    Pagani
                  </span>
                </div>
                <p className="font-sans text-white/20 text-xs leading-relaxed max-w-sm">
                  Pagani Automobili S.p.A. — San Cesario sul Panaro, Modena,
                  Italy. Manufacturers of extreme performance automobiles since
                  1992.
                </p>
                <div className="flex gap-3 pt-2">
                  {["IG", "FB", "YT", "X"].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/30 text-[10px] font-orbitron hover:border-pagani-gold/40 hover:text-pagani-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.15)] transition-all duration-300"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="space-y-4">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Explore
                </span>
                {["Zonda R", "Huayra", "Utopia", "Heritage", "Craftsmanship"].map(
                  (link) => (
                    <a
                      key={link}
                      href="#"
                      className="font-sans text-white/25 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 block"
                    >
                      {link}
                    </a>
                  )
                )}
              </div>

              {/* Contact */}
              <div className="space-y-4">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Connect
                </span>
                {["info@pagani.com", "+39 059 936 28 00", "Book a Tour", "Press Kit"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#"
                      className="font-sans text-white/25 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 block"
                    >
                      {item}
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p
                className="font-orbitron text-[8px] tracking-[0.3em] text-white/15 uppercase"
                suppressHydrationWarning
              >
                © {new Date().getFullYear()} Pagani Automobili S.p.A. All Rights
                Reserved.
              </p>
              <div className="flex gap-8">
                {["Privacy", "Cookies", "Legal"].map((l) => (
                  <a
                    key={l}
                    href="#"
                    className="font-orbitron text-[8px] tracking-[0.2em] text-white/15 uppercase hover:text-white/40 transition-colors duration-300"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
