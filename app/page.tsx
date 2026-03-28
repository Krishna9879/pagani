"use client";

import { useRef } from "react";
import { useScroll, motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";

// Reusable fade-in wrapper on scroll
function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const allSpecs = [
  { label: "Engine", value: "V12 Naturally Aspirated" },
  { label: "Displacement", value: "5,987 cc" },
  { label: "Max Power", value: "750 HP / 551 kW" },
  { label: "Max Torque", value: "710 Nm" },
  { label: "Top Speed", value: "> 350 km/h" },
  { label: "0–100 km/h", value: "2.7 s" },
  { label: "0–200 km/h", value: "6.8 s" },
  { label: "Dry Weight", value: "1,070 kg" },
  { label: "Wheelbase", value: "2,730 mm" },
  { label: "Downforce", value: "750 kg at top speed" },
  { label: "Gearbox", value: "6-speed sequential" },
  { label: "Chassis", value: "Carbon-Titanium Monocoque" },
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
    body: "The Zonda R — a track-only evolution pushing the Zonda concept to its absolute extreme. Only 15 units ever produced.",
  },
  {
    year: "2013",
    title: "Final Evolution",
    body: "The Zonda Revolución closes the chapter — 800 HP, 6-speed sequential gearbox, and an aerodynamic package drawn from Formula 1.",
  },
];

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-[#e8e8e8] relative">
      <Navbar />

      {/* ════════════════════════════════════════
          SCROLL SEQUENCE — 600vh sticky canvas
      ════════════════════════════════════════ */}
      <section
        ref={containerRef}
        className="h-[600vh] relative"
        style={{ position: "relative" }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={240}
            imageFolderPath="/images/zonda-sequence"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* ════════════════════════════════════════
          DARK SECTION — everything below
      ════════════════════════════════════════ */}
      <div className="relative z-20 bg-[#0d0d0d]">

        {/* ── INTRO BANNER ── */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <FadeIn delay={0}>
            <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
              Track-Only Masterpiece
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-orbitron font-extralight text-4xl md:text-6xl lg:text-7xl text-white tracking-tight mt-5 mb-8 leading-[1.05]">
              Not a car.<br />
              <span className="text-pagani-gold">A philosophy.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-sans text-white/40 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              The Pagani Zonda R was conceived for one purpose alone: absolute lap records. Derived from the legendary CLK-GTR racing programme,
              every gram was chosen, every surface sculpted, every component individually verified under the most demanding conditions imaginable.
            </p>
          </FadeIn>
        </section>

        {/* ── HAIRLINE DIVIDER ── */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        {/* ── KEY STATS ROW ── */}
        <section className="py-20 md:py-24">
          <div className="grid grid-cols-3 md:grid-cols-3 max-w-4xl mx-auto px-6 gap-[1px] bg-white/[0.04]">
            {[
              { label: "Total Units Produced", value: "15" },
              { label: "Max Power", value: "750 HP" },
              { label: "Top Speed", value: ">350 km/h" },
            ].map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.1}>
                <div className="bg-[#0d0d0d] p-8 md:p-12 text-center group hover:bg-[#161616] transition-colors duration-500">
                  <p className="font-orbitron text-3xl md:text-5xl font-extralight text-white group-hover:text-pagani-gold transition-colors duration-500 mb-3">
                    {s.value}
                  </p>
                  <span className="font-orbitron text-[8px] tracking-[0.3em] text-pagani-gold/60 uppercase">
                    {s.label}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── HAIRLINE ── */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        {/* ── HERITAGE TIMELINE ── */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <FadeIn>
            <div className="mb-16">
              <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                Heritage
              </span>
              <h2 className="font-orbitron text-3xl md:text-4xl font-light text-white tracking-tight mt-4">
                The evolution of an obsession.
              </h2>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-0">
            {heritageItems.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.12}>
                <div className="flex gap-8 md:gap-16 group border-b border-white/[0.05] py-10 hover:border-pagani-gold/20 transition-colors duration-500">
                  <div className="shrink-0 w-16 md:w-24">
                    <span className="font-orbitron text-[11px] text-pagani-gold/60 tracking-widest font-bold">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-orbitron text-lg md:text-xl text-white font-light tracking-wide mb-3 group-hover:text-pagani-gold transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="font-sans text-white/30 text-sm leading-relaxed max-w-xl">
                      {item.body}
                    </p>
                  </div>
                  <div className="hidden md:flex shrink-0 items-center">
                    <span className="font-orbitron text-[9px] tracking-[0.3em] text-white/10 uppercase group-hover:text-pagani-gold/40 transition-colors duration-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── HAIRLINE ── */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        {/* ── FULL SPECIFICATIONS TABLE ── */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <FadeIn>
            <div className="mb-16">
              <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                Specifications
              </span>
              <h2 className="font-orbitron text-3xl md:text-4xl font-light text-white tracking-tight mt-4">
                Built to no compromise.
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-white/[0.04]">
            {allSpecs.map((spec, i) => (
              <FadeIn key={spec.label} delay={Math.floor(i / 2) * 0.06}>
                <div className="bg-[#0d0d0d] flex items-center justify-between px-6 py-5 group hover:bg-[#161616] transition-colors duration-400">
                  <span className="font-orbitron text-[9px] tracking-[0.25em] text-white/30 uppercase group-hover:text-white/50 transition-colors duration-300">
                    {spec.label}
                  </span>
                  <span className="font-orbitron text-sm md:text-base text-white font-light group-hover:text-pagani-gold transition-colors duration-300">
                    {spec.value}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── HAIRLINE ── */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        {/* ── FEATURES TWO-COLUMN ── */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
            {[
              {
                tag: "Aerodynamics",
                title: "Born from Wind Tunnels",
                body: "Every surface of the Zonda R has been sculpted in the wind tunnel. Active aerodynamic elements generate over 750 kg of downforce at maximum speed, keeping the car planted through the most demanding corners on earth.",
              },
              {
                tag: "Materials",
                title: "Carbon-Titanium Monocoque",
                body: "The central tub is crafted from a proprietary carbon-titanium weave developed exclusively by Pagani — five times stronger than high-grade steel at a fraction of the weight. This structure becomes one with the car.",
              },
              {
                tag: "Powertrain",
                title: "Naturally Aspirated V12",
                body: "The 6.0-litre AMG V12 screams to 8,500 rpm. No turbochargers, no compromises. Pure mechanical fury channeled through a 6-speed sequential gearbox with paddle-activated shifts in under 50 milliseconds.",
              },
              {
                tag: "Exclusivity",
                title: "Only 15 Were Ever Made",
                body: "The Pagani Zonda R is not a limited edition. It is an exclusive circle of 15. Each owner received a vehicle hand-assembled over thousands of hours, tested by Horacio Pagani himself before leaving the atelier.",
              },
            ].map((f, i) => (
              <FadeIn key={f.tag} delay={(i % 2) * 0.1}>
                <div className="space-y-4 group">
                  <span className="font-orbitron text-[9px] tracking-[0.3em] text-pagani-gold uppercase font-bold">
                    {f.tag}
                  </span>
                  <h3 className="font-orbitron text-xl md:text-2xl font-light text-white tracking-wide group-hover:text-pagani-gold transition-colors duration-500">
                    {f.title}
                  </h3>
                  <div className="w-8 h-[1px] bg-pagani-gold/30 group-hover:w-16 transition-all duration-500" />
                  <p className="font-sans text-white/30 text-sm leading-relaxed">
                    {f.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── HAIRLINE ── */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        {/* ── INQUIRE CTA ── */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-36 text-center">
          <FadeIn delay={0}>
            <span className="font-orbitron text-[9px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
              Ownership
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-orbitron font-extralight text-4xl md:text-6xl text-white tracking-tight mt-5 mb-4">
              Begin the conversation.
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="font-sans text-white/30 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-12">
              Pagani does not simply sell automobiles. We build relationships with
              those who share our passion for perfection. Contact us to explore
              availability and bespoke configuration options.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-pagani-gold text-[#0d0d0d] px-10 py-4 font-orbitron font-bold text-[10px] tracking-[0.25em] uppercase hover:bg-bright-gold transition-colors duration-300 cursor-pointer min-w-[200px]">
                Contact Dealer
              </button>
              <button className="border border-white/15 text-white/50 px-10 py-4 font-orbitron text-[10px] tracking-[0.25em] uppercase hover:border-pagani-gold hover:text-white transition-all duration-300 cursor-pointer min-w-[200px]">
                Download Brochure
              </button>
            </div>
          </FadeIn>
          <FadeIn delay={0.25}>
            <p className="font-orbitron text-[9px] tracking-widest text-white/15 uppercase mt-10">
              € 1,500,000 — Inclusive of applicable taxes
            </p>
          </FadeIn>
        </section>

        {/* ── FOOTER ── */}
        <footer className="border-t border-white/[0.05]">
          <div className="max-w-5xl mx-auto px-6 md:px-12 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
              {/* Brand */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[17px] border-l-transparent border-r-transparent border-b-pagani-gold" />
                  <span className="font-orbitron font-bold text-lg tracking-[0.2em] text-white uppercase">
                    Pagani
                  </span>
                </div>
                <p className="font-sans text-white/25 text-xs leading-relaxed max-w-xs">
                  Pagani Automobili S.p.A. — San Cesario sul Panaro, Modena, Italy.
                  Manufacturers of extreme performance automobiles since 1992.
                </p>
              </div>

              {/* Navigation */}
              <div className="space-y-3">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Explore
                </span>
                {["Zonda R", "Huayra", "Utopia", "Heritage", "Craftsmanship", "Contact"].map((link) => (
                  <div key={link}>
                    <a
                      href="#"
                      className="font-sans text-white/30 text-sm hover:text-white transition-colors duration-300 block"
                    >
                      {link}
                    </a>
                  </div>
                ))}
              </div>

              {/* Contact */}
              <div className="space-y-3">
                <span className="font-orbitron text-[8px] tracking-[0.4em] text-pagani-gold uppercase font-bold">
                  Connect
                </span>
                {[
                  { label: "Instagram", href: "#" },
                  { label: "Facebook", href: "#" },
                  { label: "YouTube", href: "#" },
                  { label: "info@pagani.com", href: "#" },
                ].map((item) => (
                  <div key={item.label}>
                    <a
                      href={item.href}
                      className="font-sans text-white/30 text-sm hover:text-white transition-colors duration-300 block"
                    >
                      {item.label}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer bottom bar */}
            <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p
                className="font-orbitron text-[8px] tracking-[0.3em] text-white/15 uppercase"
                suppressHydrationWarning
              >
                © {new Date().getFullYear()} Pagani Automobili S.p.A. All Rights Reserved.
              </p>
              <div className="flex gap-8">
                {["Privacy Policy", "Cookie Policy", "Legal"].map((l) => (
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
