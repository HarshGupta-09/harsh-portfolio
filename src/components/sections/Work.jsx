import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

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

const EASE = [0.16, 1, 0.3, 1];

/* Jab DevBoard / NewsSphere / PrepMate deploy ho jaayein, yahan real URLs daal dena */
const LIVE_PLACEHOLDER = "/";

/* Chip ke saath wala chhota brand-colour dot */
const TAG_COLORS = {
  React: "#61DAFB",
  "React Router": "#F44250",
  "Node.js": "#5FA04E",
  Express: "#FFFFFF",
  MongoDB: "#47A248",
  JWT: "#F7DF1E",
  "Tailwind CSS": "#06B6D4",
  Motion: "#FF0055",
  Axios: "#8B5CF6",
  "REST API": "#A3A3A3",
  "Socket.io": "#FFFFFF",
  Groq: "#F55036",
};

const PROJECTS = [
  {
    name: "DevBoard",
    type: "Personal",
    span: "lg:col-span-2",
    description:
      "Workflow tool for freelancers to manage clients, projects, milestones and invoices from one dashboard.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/HarshGupta-09/DevBoard",
    demo: LIVE_PLACEHOLDER,
  },
  {
    name: "NewsSphere",
    type: "Personal",
    span: "lg:col-span-2",
    description:
      "A React news aggregator that pulls headlines from an API into a fast, responsive feed.",
    tags: ["React", "Tailwind CSS", "Axios", "REST API"],
    github: "https://github.com/HarshGupta-09/react-news-app",
    demo: LIVE_PLACEHOLDER,
  },
  {
    name: "PrepMate",
    type: "Personal",
    span: "lg:col-span-2",
    description:
      "AI mock interview platform with live HR and technical rounds, with voice in and out.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Groq"],
    github: null, // repo ready hone par link daal dena
    demo: LIVE_PLACEHOLDER,
  },
  {
    name: "OctaFilms",
    type: "Freelance",
    span: "lg:col-span-3",
    description:
      "Portfolio site for OctaFilms, a visual storytelling studio creating cinematic work from events to personal stories.",
    tags: ["React", "Tailwind CSS", "Motion"],
    github: "https://github.com/HarshGupta-09/octafilms-portfolio",
    demo: "https://octafilms-portfolio.vercel.app/",
    external: true,
  },
  {
    name: "Hotel Vrindavan",
    type: "Freelance",
    span: "lg:col-span-3",
    description:
      "Website for Hotel Vrindavan, Jabalpur, covering rooms, restaurant, marriage garden, banquet hall and gallery.",
    tags: ["React", "React Router", "Tailwind CSS", "Motion"],
    github: "https://github.com/HarshGupta-09/hotel-vrindavan-website",
    demo: "https://hotel-vrindavan-website.vercel.app/",
    external: true,
  },
];

function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, "0");
  const linkProps = project.external
    ? { target: "_blank", rel: "noreferrer" }
    : {};

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: EASE }}
      whileHover={{ y: -6 }}
      className={`group glass relative flex flex-col overflow-hidden rounded-[28px] bg-gradient-to-b from-white/[0.07] to-white/[0.015] p-7 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] transition-colors duration-500 hover:border-[#EF4444]/40 sm:p-8 ${project.span}`}
    >
      {/* Always-on top accent line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#EF4444]/70 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Always-on corner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#EF4444]/15 blur-3xl transition-all duration-700 group-hover:bg-[#EF4444]/25"
      />

      {/* Mouse-follow spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgba(239,68,68,0.10), transparent 60%)",
        }}
      />

      {/* Top row: number + type */}
      <div className="relative flex items-start justify-between gap-4">
        <span
          className="font-display text-5xl font-bold leading-none tracking-tighter text-transparent"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.28)" }}
        >
          {num}
        </span>

        <span
          className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] ${
            project.type === "Freelance"
              ? "border-[#EF4444]/30 bg-[#EF4444]/10 text-red-300"
              : "border-white/10 text-white/45"
          }`}
        >
          {project.type}
        </span>
      </div>

      {/* Name + description */}
      <h3 className="relative mt-8 font-display text-3xl font-bold tracking-tight">
        {project.name}
      </h3>
      <p className="relative mt-3 text-[15px] leading-relaxed text-white/60">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="relative mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/75"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: TAG_COLORS[tag] ?? "rgba(255,255,255,0.4)",
              }}
            />
            {tag}
          </span>
        ))}
      </div>

      {/* Links (card ke bottom mein pinned) */}
      <div className="relative mt-auto flex flex-wrap items-center gap-3 pt-8">
        <a
          href={project.demo}
          {...linkProps}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors duration-300 hover:bg-[#EF4444] hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          Live Demo
        </a>

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/85 transition-colors duration-300 hover:border-[#EF4444]/60 hover:text-white"
          >
            <GithubIcon />
            Code
          </a>
        ) : (
          <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-white/30">
            <GithubIcon />
            Code · soon
          </span>
        )}
      </div>
    </motion.article>
  );
}

function Work() {
  return (
    <section
      id="work"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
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
              Five projects.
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
            Client work and personal builds, designed and engineered by me.
            Every pixel and every endpoint, intentional.
          </motion.p>
        </div>

        {/* Projects: 3 + 2 layout on desktop */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;