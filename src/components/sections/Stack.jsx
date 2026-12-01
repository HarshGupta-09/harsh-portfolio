import { motion } from "motion/react";

const SKILLS = [
  { code: "JV", name: "Java" },
  { code: "RC", name: "React" },
  { code: "NJ", name: "Node.js" },
  { code: "EX", name: "Express" },
  { code: "MG", name: "MongoDB" },
  { code: "TW", name: "Tailwind CSS" },
  { code: "JS", name: "JavaScript" },
  { code: "TS", name: "TypeScript" },
  { code: "GT", name: "Git" },
  { code: "DK", name: "Docker" },
  { code: "AW", name: "AWS" },
  { code: "AI", name: "AI APIs" },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      {/* Soft red ambient glow (top center) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 18%, rgba(239,68,68,0.09), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-[#EF4444]"
            >
              <span className="h-px w-8 bg-[#EF4444]" />
              02 · Stack
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
            >
              Tools that
              <br />
              <span className="font-normal italic">shape</span> the work.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-sm leading-relaxed text-white/55 md:text-right"
          >
            Languages, runtimes and platforms I reach for daily. No bars, no
            scores — just craft picked up on real problems.
          </motion.p>
        </div>

        {/* Skills grid */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: (i % 6) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group glass relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl p-5 transition-all duration-500 hover:border-[#EF4444]/50"
            >
              {/* Hover tint */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(239,68,68,0.04), rgba(239,68,68,0.18))",
                }}
              />

              {/* Top row */}
              <div className="relative flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 font-mono text-[10px] text-white/70 transition-all duration-500 group-hover:border-[#EF4444]/70 group-hover:bg-[#EF4444]/10 group-hover:text-white">
                  {skill.code}
                </span>
                <span className="font-mono text-[10px] text-white/30">
                  /{String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Bottom */}
              <div className="relative">
                <h3 className="font-display text-lg font-bold tracking-tight">
                  {skill.name}
                </h3>
                <div className="mt-3 h-px w-5 bg-white/25 transition-all duration-500 group-hover:w-full group-hover:bg-white/50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;