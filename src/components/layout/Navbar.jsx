import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" }, // Stack section ka id "skills" hai
  { name: "Work", href: "#work" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

const EASE = [0.16, 1, 0.3, 1];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const pillRef = useRef(null);

  // Scroll-spy: jo section screen ke beech mein hai wahi active
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Scroll hone par pill thodi solid ho jaati hai
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: bahar click, Escape, ya desktop size pe close
  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (e) => {
      if (pillRef.current && !pillRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5 sm:px-5 sm:pt-7">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl justify-end"
      >
        <motion.div
          ref={pillRef}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className={`relative flex w-full items-center justify-between rounded-full border p-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 md:w-auto md:justify-start ${
            scrolled
              ? "border-white/15 bg-black/80 shadow-[0_8px_40px_rgba(0,0,0,0.55)]"
              : "border-white/10 bg-black/50"
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 py-1.5 pl-3 pr-4 md:border-r md:border-white/10"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white shadow-[0_0_16px_rgba(239,68,68,0.45)]">
              H
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white">
              Harsh.
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 pl-2 pr-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="group ml-2 hidden items-center gap-2 rounded-full bg-[#EF4444] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(239,68,68,0.3)] transition-all duration-300 hover:bg-[#DC2626] hover:shadow-[0_0_32px_rgba(239,68,68,0.5)] md:inline-flex"
          >
            Let's talk
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/[0.08] md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Mobile menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="absolute inset-x-0 top-full mt-3 flex origin-top flex-col rounded-3xl border border-white/10 bg-[#0b0b0b]/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
              >
                {navLinks.map((link, i) => {
                  const isActive = active === link.href;

                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] transition-colors ${
                        isActive
                          ? "bg-white/[0.07] text-white"
                          : "text-white/65 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                      )}
                    </motion.a>
                  );
                })}

                <motion.a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + navLinks.length * 0.04, duration: 0.3 }}
                  className="mt-1 flex items-center justify-between rounded-2xl bg-[#EF4444] px-4 py-3 text-[15px] font-medium text-white"
                >
                  Let's talk
                  <ArrowUpRight size={16} />
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </nav>
    </header>
  );
}

export default Navbar;