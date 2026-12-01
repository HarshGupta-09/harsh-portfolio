import { motion } from "motion/react";

const stackItems = [
  { initials: "JV", name: "Java" },
  { initials: "RC", name: "React" },
  { initials: "NJ", name: "Node.js" },
  { initials: "EX", name: "Express" },
  { initials: "MG", name: "MongoDB" },
  { initials: "TW", name: "Tailwind CSS" },
  { initials: "JS", name: "JavaScript" },
  { initials: "TS", name: "TypeScript" },
  { initials: "GT", name: "Git" },
  { initials: "DK", name: "Docker" },
  { initials: "AW", name: "AWS" },
  { initials: "AI", name: "AI APIs" },
];

function StackCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: (index % 6) * 0.04,
        ease: "easeOut",
      }}
      whileHover={{ y: -4 }}
      className="group relative flex min-h-[172px] flex-col justify-between overflow-hidden rounded-[15px] border border-white/[0.09] bg-white/[0.025] p-[18px] transition-colors duration-300 hover:border-red-500/40 hover:bg-red-500/[0.07]"
    >
      {/* Red hover glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(239,68,68,0.16),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <span className="flex h-[32px] min-w-[32px] items-center justify-center rounded-[8px] border border-white/[0.1] bg-black/20 px-1.5 font-mono text-[10px] text-white/65 transition-colors duration-300 group-hover:border-red-500/35 group-hover:text-red-300">
          {item.initials}
        </span>

        <span className="font-mono text-[10px] text-white/30">
          /{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative">
        <h3 className="text-[14px] font-medium tracking-[-0.03em] text-white">
          {item.name}
        </h3>

        <div className="mt-[9px] h-px w-[20px] bg-white/20 transition-all duration-300 group-hover:w-full group-hover:bg-red-400/70" />
      </div>
    </motion.div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="relative overflow-hidden py-28 md:py-32">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-[25%] top-[8%] h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-red-900/[0.08] blur-[120px]" />

      <div className="container relative mx-auto px-5">
        {/* Section heading */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-red-400/80">
              <span className="h-px w-7 bg-red-400/70" />
              <span>02 · Stack</span>
            </div>

            <h2 className="font-display text-5xl font-medium leading-[1.08] tracking-[-0.055em] text-white md:text-6xl">
              Tools that
              <br />
              <span className="italic">shape</span> the work.
            </h2>
          </div>

          <p className="max-w-[350px] justify-self-start text-left text-[13px] leading-[1.8] text-white/45 md:justify-self-end md:text-right">
            Languages, runtimes and platforms I reach for daily.
            <br />
            No bars, no scores — just craft picked up on real problems.
          </p>
        </div>

        {/* Stack cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-[13px] lg:grid-cols-6">
          {stackItems.map((item, index) => (
            <StackCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}