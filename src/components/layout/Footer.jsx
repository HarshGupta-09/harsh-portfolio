import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";

const WORD = "HARSH".split("");
const EASE = [0.16, 1, 0.3, 1];

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden">
      {/* Faint grid, fades toward edges */}
      <div
        aria-hidden
        className="grid-pattern pointer-events-none absolute inset-0 opacity-40"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 40%, black, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 40%, black, transparent 80%)",
        }}
      />

      {/* Red glows: top center + left edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 20%, rgba(239,68,68,0.10), transparent 70%), radial-gradient(ellipse 18% 30% at 0% 25%, rgba(239,68,68,0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        {/* Giant wordmark */}
        <div
          aria-hidden
          className="flex select-none items-end justify-center pb-16 pt-24 md:pb-24 md:pt-40"
        >
          <div
            className="flex items-end font-display font-black uppercase leading-[0.8] tracking-[-0.06em] text-white/[0.045]"
            style={{ fontSize: "clamp(5rem, 14vw, 17rem)" }}
          >
            {WORD.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: i * 0.07, ease: EASE }}
                className="inline-block cursor-default transition-colors duration-500 hover:text-white/[0.12]"
              >
                {letter}
              </motion.span>
            ))}
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: WORD.length * 0.07 + 0.1,
              }}
              className="ml-[0.03em] inline-block h-[0.19em] w-[0.19em] origin-bottom-left bg-[#EF4444]/35"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col gap-5 border-t border-white/10 pb-10 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EF4444] text-xs font-bold text-white">
              H
            </span>
            <p className="text-sm leading-none text-white/55">
              Designed &amp; developed by{" "}
              <span className="font-medium text-white">Harsh Gupta</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
              © {new Date().getFullYear()} · All rights reserved
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/60 transition-colors duration-300 hover:text-white"
            >
              Back to top
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#EF4444] group-hover:bg-[#EF4444]">
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;