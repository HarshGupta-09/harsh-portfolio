import { motion } from "motion/react";
import { Compass, Cpu, Sparkles, Code2, Rocket, Heart } from "lucide-react";

const STORY_CARDS = [
  {
    icon: Compass,
    eyebrow: "Mission",
    title: "Engineering with intent.",
    body: "I build software that people actually enjoy using — pixel-perfect interfaces over solid distributed backends.",
    span: "md:col-span-7",
  },
  {
    icon: Cpu,
    eyebrow: "Edge",
    title: "AI · Native.",
    body: "Plugging LLMs, vector stores and agents into products that feel magical, not robotic.",
    span: "md:col-span-5",
  },
  {
    icon: Code2,
    eyebrow: "Craft",
    title: "Clean code, clean shipping.",
    body: "Java, TypeScript and React with discipline — readable, tested, deployable on Friday.",
    span: "md:col-span-5",
  },
  {
    icon: Rocket,
    eyebrow: "Pace",
    title: "Ship → learn → repeat.",
    body: "20+ side projects across full-stack, AI and dev-tooling.",
    span: "md:col-span-4",
  },
  {
    icon: Heart,
    eyebrow: "Why",
    title: "Building feels right.",
    body: "I'm in love with the loop of typing, compiling and watching ideas come alive.",
    span: "md:col-span-3",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-12 md:py-40"
    >
      {/* Soft red ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 55% 40%, rgba(239,68,68,0.08), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14">
          {/* Sticky title and story */}
          <div className="self-start md:sticky md:top-32 md:col-span-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-[#EF4444]"
            >
              <span className="h-px w-8 bg-[#EF4444]" />
              01 · About
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mt-6 font-display text-5xl font-bold leading-[0.9] tracking-tight md:text-6xl lg:text-7xl"
            >
              The
              <br />
              <span className="text-stroke">curious</span>
              <br />
              engineer.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 max-w-md leading-relaxed text-white/55"
            >
              A short story of how a kid who loved breaking things on his
              laptop ended up writing software for a living.
            </motion.p>

            <div className="mt-8 flex items-center gap-3 text-white/40">
              <Sparkles className="h-4 w-4 shrink-0 text-[#EF4444]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em]">
                Based in India · Available worldwide
              </span>
            </div>
          </div>

          {/* Bento cards */}
          <div className="grid grid-cols-1 gap-4 md:col-span-8 md:grid-cols-12 md:gap-5">
            {STORY_CARDS.map((card, i) => {
              const Icon = card.icon;

              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:border-[#EF4444]/30 md:p-8 ${card.span} glass`}
                >
                  {/* Hover glow */}
                  <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#EF4444]/0 blur-3xl transition-all duration-700 group-hover:bg-[#EF4444]/10" />

                  <Icon
                    className="relative h-6 w-6 text-[#EF4444]"
                    strokeWidth={1.5}
                  />

                  <div className="relative mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                    {card.eyebrow}
                  </div>

                  <h3 className="relative mt-2 font-display text-xl font-bold leading-tight tracking-tight md:text-2xl">
                    {card.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-relaxed text-white/55 md:text-[15px]">
                    {card.body}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;