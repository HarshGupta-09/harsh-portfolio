import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const SIZE = 640; // glow ka diameter (px)

function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const hasMoved = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring hi "trail" effect deta hai: glow cursor ke peeche lazily follow karta hai
  const springConfig = { stiffness: 90, damping: 22, mass: 0.6 };
  const sx = useSpring(x, springConfig);
  const sy = useSpring(y, springConfig);

  // Sirf mouse wale devices pe (touch pe nahi)
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const onChange = (e) => setEnabled(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);

      // Pehli move pe glow seedha cursor pe jump kare, screen ke bahar se na aaye
      if (!hasMoved.current) {
        hasMoved.current = true;
        sx.jump(e.clientX);
        sy.jump(e.clientY);
      }
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, x, y, sx, sy]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 rounded-full will-change-transform"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{
        x: sx,
        y: sy,
        width: SIZE,
        height: SIZE,
        marginLeft: -SIZE / 2,
        marginTop: -SIZE / 2,
        background:
          "radial-gradient(circle closest-side, rgba(239,68,68,0.13) 0%, rgba(239,68,68,0.075) 30%, rgba(239,68,68,0.03) 62%, transparent 100%)",
      }}
    />
  );
}

export default CursorGlow;