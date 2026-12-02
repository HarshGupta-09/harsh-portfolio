import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, ArrowRight, Download, Sparkles } from "lucide-react";

const ROTATING_TITLES = [
  "Software Engineer",
  "Full Stack Developer",
  "Java Developer",
  "AI Builder",
  "Problem Solver",
  "Product Builder",
];

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((current) => (current + 1) % ROTATING_TITLES.length);
    }, 2200);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section
      id="home"
      // NOTE: bg-[#050505] hata diya, warna CursorGlow chhup jaata tha
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-16 pt-28 text-white md:pt-32"
    >
      {/* Background glow (static, halka) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 40% 35%, rgba(239,68,68,0.07), transparent 70%)",
        }}
      />

      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />

      {/* Decorative circles and dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[24%] hidden h-32 w-32 rounded-full border border-white/[0.07] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[15%] top-[19%] h-3 w-3 rounded-full bg-red-500/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[25%] right-[10%] hidden h-40 w-40 rounded-full border border-red-500/[0.12] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[21%] left-[15%] h-2 w-2 rounded-full bg-white/20"
      />

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center"
      >
        {/* Availability */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70 sm:text-xs">
            Available for opportunities
          </span>
        </div>

        {/* Eyebrow */}
        <p className="mb-5 font-body text-sm uppercase tracking-[0.3em] text-white/55 sm:text-[22px]">
          <span className="mr-4">——</span>
          Portfolio · 2026
        </p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-x-3 font-heading text-5xl font-bold leading-[0.92] tracking-[-0.04em] sm:text-7xl lg:text-[8rem]"
        >
          <span>Hi, I'm</span>

          <span className="relative inline-block">
            {/* Gradient text: top white -> bottom soft grey */}
            <span
              className="relative z-10"
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, #ffffff 35%, rgba(255,255,255,0.55))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Harsh
            </span>

            {/* Hand-drawn underline, draws itself on load */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
              className="absolute -bottom-3 left-0 h-3 w-full overflow-visible sm:-bottom-5"
            >
              <motion.path
                d="M2 7 C 50 3, 110 10, 198 4"
                fill="none"
                stroke="#EF4444"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
              />
            </svg>
          </span>

          <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)]">
            Gupta
          </span>
        </motion.h1>

        {/* Rotating role */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
            Currently
          </span>

          <div className="relative flex h-10 min-w-[260px] items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] px-7 md:h-11 md:min-w-[320px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROTATING_TITLES[index]}
                initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
                transition={{
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="whitespace-nowrap font-body text-base text-white/90 md:text-lg"
              >
                <Sparkles className="mr-2 inline h-4 w-4 text-red-400" />
                {ROTATING_TITLES[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 max-w-[640px] font-body text-sm leading-7 text-white/55 sm:text-[17px]"
        >
          I design and engineer products at the intersection of clean systems,
          delightful interfaces and intelligent automation — turning ideas into
          software that ships.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3.5 font-body text-[15px] font-medium text-white transition-colors hover:bg-red-400"
          >
            <Download size={16} />
            Download Resume
          </a>

          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3.5 font-body text-[15px] text-white transition-colors hover:bg-white/[0.08]"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3.5 font-body text-[15px] text-white/70 transition-colors hover:text-white"
          >
            Contact Me
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-white/40 transition-colors hover:text-white/70"
        aria-label="Scroll to next section"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">
          Scroll
        </span>

        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}

export default Hero;