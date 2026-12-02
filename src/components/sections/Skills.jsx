import { motion } from "motion/react";
import { BrainCircuit } from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiGit,
  SiDocker,
  SiNumpy,
  SiFramer,
} from "react-icons/si";
import {
  FaJava,
  FaAws,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaLinux,
} from "react-icons/fa";

const CATEGORIES = [
  {
    title: "Languages",
    skills: [
      { icon: FaJava, name: "Java", color: "#ED8B00" },
      { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
      { icon: SiTypescript, name: "TypeScript", color: "#3B8EEA" },
      { icon: FaPython, name: "Python", color: "#4B8BBE" },
      { icon: FaHtml5, name: "HTML", color: "#E34F26" },
      { icon: FaCss3Alt, name: "CSS", color: "#33A9DC" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { icon: SiReact, name: "React", color: "#61DAFB" },
      { icon: SiNodedotjs, name: "Node.js", color: "#5FA04E" },
      { icon: SiExpress, name: "Express", color: "#FFFFFF" },
      { icon: SiTailwindcss, name: "Tailwind CSS", color: "#06B6D4" },
      { icon: SiFramer, name: "Motion", color: "#FF0055" },
      { icon: SiNumpy, name: "NumPy", color: "#4DABCF" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
      { icon: SiMysql, name: "MySQL", color: "#3FA4C7" },
      { icon: SiPostgresql, name: "PostgreSQL", color: "#5B8DEF" },
      { icon: SiRedis, name: "Redis", color: "#DC382D" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { icon: SiGit, name: "Git", color: "#F05032" },
      { icon: FaLinux, name: "Linux", color: "#FCC624" },
      { icon: SiDocker, name: "Docker", color: "#2496ED" },
      { icon: FaAws, name: "AWS", color: "#FF9900" },
      { icon: BrainCircuit, name: "AI APIs", color: "#EF4444" },
    ],
  },
];

const EASE = [0.16, 1, 0.3, 1];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

const chipVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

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

        {/* Categories */}
        <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
          {CATEGORIES.map((category, ci) => (
            <div
              key={category.title}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              {/* Category label */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE }}
                className="md:col-span-3"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#EF4444]">
                  {String(ci + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                  {category.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
                  {category.skills.length} skills
                </p>
              </motion.div>

              {/* Chips */}
              <motion.ul
                variants={listVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-wrap content-start gap-2.5 sm:gap-3 md:col-span-9"
              >
                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.li
                      key={skill.name}
                      variants={chipVariants}
                      style={{ "--brand": skill.color }}
                      className="group glass inline-flex cursor-default items-center gap-2.5 rounded-full py-2 pl-2 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#EF4444]/50 hover:bg-[#EF4444]/[0.06] sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-5"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[color:var(--brand)] transition-all duration-300 group-hover:scale-110 group-hover:border-[color:var(--brand)] group-hover:shadow-[0_0_14px_var(--brand)] sm:h-8 sm:w-8">
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                      </span>
                      <span className="font-display text-sm font-medium tracking-tight text-white/90 sm:text-[15px]">
                        {skill.name}
                      </span>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;