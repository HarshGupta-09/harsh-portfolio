import { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useInView,
  useScroll,
  useSpring,
} from "motion/react";
import {
  Code2,
  Coffee,
  Network,
  Globe,
  Layers,
  Rocket,
  BrainCircuit,
  Target,
} from "lucide-react";

const TIMELINE = [
  {
    year: "2019",
    icon: Code2,
    title: "Started Programming",
    body: "First Hello World — and the spark that never went out.",
  },
  {
    year: "2020",
    icon: Coffee,
    title: "Discovered Java",
    body: "Fell hard for OOP, JVM internals and clean abstractions.",
  },
  {
    year: "2021",
    icon: Network,
    title: "Deep Dive into DSA",
    body: "250+ problems. Patterns over memorisation.",
  },
  {
    year: "2022",
    icon: Globe,
    title: "Web Development",
    body: "HTML, CSS, JS — then React. The web became a canvas.",
  },
  {
    year: "2023",
    icon: Layers,
    title: "Full Stack Engineering",
    body: "MERN, Java + Spring, REST, system design fundamentals.",
  },
  {
    year: "2024",
    icon: Rocket,
    title: "Building Products",
    body: "Shipped DevBoard, NewsSphere, PrepMate and more.",
  },
  {
    year: "2025",
    icon: BrainCircuit,
    title: "AI Engineering",
    body: "LLM agents, RAG, vector DBs — making software think.",
  },
  {
    year: "NEXT",
    icon: Target,
    title: "Future Goals",
    body: "Build a 0→1 AI product loved by a million developers.",
  },
];

const STATS = [
  {
    value: 250,
    label: "DSA Problems",
    sub: "Solved across LeetCode, GFG & CSES",
  },
  {
    value: 20,
    label: "Projects",
    sub: "Shipped end-to-end as solo developer",
  },
  {
    value: 10,
    label: "Technologies",
    sub: "From Java to LLMs, daily-driver level",
  },
  {
    value: 1000,
    label: "Hours Coding",
    sub: "Pure focus time — and counting",
  },
];

/* 0 -> value counter, triggers once when scrolled into view */
function Counter({ value, suffix = "+", duration = 2.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function Journey() {
  const timelineRef = useRef(null);

  // Red progress line that fills as you scroll through the timeline
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <section
      id="journey"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      {/* Ambient red glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 35% at 45% 12%, rgba(239,68,68,0.10), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-[#EF4444]"
          >
            <span className="h-px w-8 bg-[#EF4444]" />
            04 · Journey
            <span className="h-px w-8 bg-[#EF4444]" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            From <span className="font-normal italic">Hello World</span>
            <br />
            to shipping products.
          </motion.h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative mx-auto mt-24 max-w-5xl">
          {/* Base line */}
          <div
            aria-hidden
            className="absolute bottom-5 left-4 top-5 w-px -translate-x-1/2 bg-white/10 md:left-1/2"
          />
          {/* Scroll progress line */}
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-5 left-4 top-5 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-[#EF4444] to-[#EF4444]/40 md:left-1/2"
          />

          <div className="space-y-16">
            {TIMELINE.map((item, i) => {
              const Icon = item.icon;
              const isLeft = i % 2 === 0;

              return (
                <div key={item.title} className="relative">
                  {/* Dot */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                      delay: 0.1,
                    }}
                    className="absolute left-4 top-1 z-10 -translate-x-1/2 md:left-1/2"
                  >
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#EF4444]/30 bg-[#050505]">
                      <span className="animate-pulse-glow absolute inset-0 rounded-full bg-[#EF4444]/20 shadow-[0_0_24px_rgba(239,68,68,0.45)]" />
                      <span className="relative h-4 w-4 rounded-full bg-[#EF4444]" />
                    </div>
                  </motion.div>

                  {/* Card */}
                  <motion.article
                    initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4 }}
                    className={`glass group w-auto rounded-2xl px-8 py-6 transition-colors duration-500 hover:border-[#EF4444]/30 md:w-[calc(50%-72px)] ${
                      isLeft
                        ? "ml-12 md:ml-0 md:mr-auto md:text-right"
                        : "ml-12 md:ml-auto"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                        {item.year}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#EF4444] transition-transform duration-500 group-hover:scale-125"
                        strokeWidth={1.75}
                      />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight md:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[15px] leading-relaxed text-white/55">
                      {item.body}
                    </p>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats panel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="glass relative mt-40 overflow-hidden rounded-[28px] p-8 md:mt-72 md:p-14"
        >
          {/* Red tint, bottom-right */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 80% at 88% 75%, rgba(239,68,68,0.14), transparent 70%)",
            }}
          />

          <div className="relative grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
              >
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#EF4444]">
                  <span className="h-[3px] w-[3px] rounded-full bg-[#EF4444]" />
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div
                  className={`mt-3 ${
                    i > 0 ? "lg:-ml-3.5 lg:border-l lg:border-white/10 lg:pl-3.5" : ""
                  }`}
                >
                  <div className="font-display text-5xl font-bold leading-none tracking-tighter sm:text-6xl xl:text-7xl">
                    <Counter value={stat.value} duration={2 + i * 0.2} />
                  </div>

                  <div className="mt-5 text-base font-medium text-white">
                    {stat.label}
                  </div>

                  <p className="mt-2 text-[13px] leading-snug text-white/40">
                    {stat.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Journey;