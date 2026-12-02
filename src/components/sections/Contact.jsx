import { motion } from "motion/react";
import { Mail, FileDown, ArrowUpRight } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

function GithubIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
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

function LinkedinIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function LeetcodeIcon({ className = "h-5 w-5" }) {
  return <SiLeetcode className={className} aria-hidden />;
}

const CONTACTS = [
  {
    label: "Email",
    value: "harshgupta82003@gmail.com",
    href: "mailto:harshgupta82003@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "in/harsh-gupta-5a9916266",
    href: "https://www.linkedin.com/in/harsh-gupta-5a9916266/",
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    value: "HarshGupta-09",
    href: "https://github.com/HarshGupta-09",
    icon: GithubIcon,
  },
  {
    label: "LeetCode",
    value: "Harsh_Gupta09",
    href: "https://leetcode.com/u/Harsh_Gupta09/",
    icon: LeetcodeIcon,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: "/Harsh_Gupta_Resume_file.pdf", // file public/ folder mein, isi exact naam se
    icon: FileDown,
    download: true,
  },
];

const EASE = [0.16, 1, 0.3, 1];

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      {/* Faint grid, fades out toward the edges */}
      <div
        aria-hidden
        className="grid-pattern pointer-events-none absolute inset-0 opacity-50"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 45%, black, transparent 75%)",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 45%, black, transparent 75%)",
        }}
      />

      {/* Big red glow behind the heading */}
      <div
        aria-hidden
        className="animate-pulse-glow pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 42%, rgba(239,68,68,0.16), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl text-center">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-[#EF4444]"
        >
          <span className="h-px w-8 bg-[#EF4444]" />
          05 · Contact
          <span className="h-px w-8 bg-[#EF4444]" />
        </motion.span>

        {/* Heading: each line reveals from below */}
        <h2 className="mt-6 font-display text-[2.4rem] font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-8xl lg:text-[112px]">
          {[
            { text: "Let's build", className: "" },
            { text: "something amazing", className: "font-normal italic" },
            { text: "together.", className: "text-stroke" },
          ].map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.12em]">
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
                className={`block ${line.className}`}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-10 max-w-xl text-base leading-relaxed text-white/55 md:text-lg"
        >
          Hiring, collaborating, freelance, or just want to nerd out about
          engineering &amp; AI — my inbox is open.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          className="mt-12"
        >
          <motion.a
            href="mailto:harshgupta82003@gmail.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 rounded-full bg-[#EF4444] py-3 pl-8 pr-3 text-lg font-medium text-white shadow-[0_0_40px_rgba(239,68,68,0.25)] transition-all duration-500 hover:bg-[#DC2626] hover:shadow-[0_0_70px_rgba(239,68,68,0.5)]"
          >
            Say hello
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#EF4444]">
              <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </motion.a>
        </motion.div>

        {/* Contact cards */}
        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
          {CONTACTS.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.label}
                href={item.href}
                {...(item.download
                  ? { download: true }
                  : item.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: EASE }}
                whileHover={{ y: -4 }}
                className="glass group relative flex items-center gap-4 overflow-hidden rounded-2xl p-6 transition-colors duration-500 hover:border-[#EF4444]/40 sm:[&:last-child:nth-child(odd)]:col-span-2"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#EF4444]/0 blur-3xl transition-all duration-700 group-hover:bg-[#EF4444]/15" />

                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors duration-500 group-hover:border-[#EF4444]/50 group-hover:text-[#EF4444]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>

                <span className="relative min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                    {item.label}
                  </span>
                  <span className="mt-1 block truncate font-display text-lg font-medium tracking-tight text-white">
                    {item.value}
                  </span>
                </span>

                <ArrowUpRight
                  className="relative h-4 w-4 shrink-0 text-white/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#EF4444]"
                  strokeWidth={1.75}
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;