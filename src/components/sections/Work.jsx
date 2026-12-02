import { motion } from "motion/react";
import { ExternalLink, ArrowUpRight } from "lucide-react";


function GithubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const PROJECTS = [
  {
    name: "DevBoard",
    title: "An obsessively clean dashboard for indie developers.",
    body: "A unified workspace that pulls GitHub, deploys, analytics and tasks into one cinematic dark interface. Built for makers who ship at 2am.",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind"],
    image: "/projects/devboard.jpg", // <- apni image ka path/URL daalo
    github: "#",
    demo: "#",
  },
  {
    name: "NewsSphere",
    title: "AI-curated news, distilled into 60 seconds.",
    body: "A mobile-first reader that summarises noisy headlines with LLMs, surfaces topics by intent and adapts to your reading taste over time.",
    tags: ["React Native", "Node.js", "Express", "AI APIs", "MongoDB"],
    image: "/projects/newssphere.jpg",
    github: "#",
    demo: "#",
  },
  {
    name: "PrepMate",
    title: "Your co-pilot for placement prep.",
    body: "DSA tracker, mock interviews, AI feedback and a personalised study graph that grows with you — from your first array to your last system-design round.",
    tags: ["Java", "Spring Boot", "React", "AI APIs", "Docker"],
    image: "/projects/prepmate.jpg",
    github: "#",
    demo: "#",
  },
];

function Work() {
  return (
    <section
      id="work"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      {/* Soft red ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 15%, rgba(239,68,68,0.08), transparent 70%)",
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
              03 · Selected Work
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
            >
              Three products.
              <br />
              <span className="text-stroke">One obsession.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-sm leading-relaxed text-white/55 md:text-right"
          >
            A curated selection of products I designed, engineered and shipped
            end-to-end. Every pixel and every endpoint, intentional.
          </motion.p>
        </div>

        {/* Projects */}
        <div className="mt-24 space-y-32 md:space-y-44">
          {PROJECTS.map((project, i) => {
            const num = String(i + 1).padStart(2, "0");
            const reversed = i % 2 === 1;

            return (
              <div
                key={project.name}
                className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12"
              >
                {/* Image card */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative h-[380px] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1a0b0b] to-[#0a0a0a] md:col-span-7 md:h-[500px] ${
                    reversed ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />

                  {/* Dark gradient for text legibility */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />

                  {/* Red tint on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-[#EF4444]/15 opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-100" />

                  {/* Project label */}
                  <div className="absolute left-6 top-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-white/70 md:left-8 md:top-8">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                    Project {num}
                  </div>

                  {/* Name + icon buttons */}
                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between md:inset-x-8 md:bottom-8">
                    <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                      {project.name}
                    </h3>

                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} source code`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors duration-300 hover:border-[#EF4444] hover:bg-[#EF4444]"
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors duration-300 hover:border-[#EF4444] hover:bg-[#EF4444]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Text side */}
                <motion.div
                  initial={{ opacity: 0, x: reversed ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className={`md:col-span-5 ${
                    reversed ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-[#EF4444]">
                    Case Study · {num}
                  </div>

                  <h3 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight md:text-[44px]">
                    {project.title}
                  </h3>

                  <p className="mt-6 text-base leading-relaxed text-white/55">
                    {project.body}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:border-[#EF4444]/50"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Source
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-colors duration-300 hover:bg-[#EF4444] hover:text-white"
                    >
                      Live demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Work;