import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Vertical timeline whose gradient line fills in as the reader scrolls through it. */
export default function TimelineRail({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative pl-8">
      <div className="absolute top-0 left-0 h-full w-px bg-line" />
      <motion.div
        style={{ scaleY }}
        className="absolute top-0 left-0 h-full w-px origin-top bg-gradient-to-b from-blue-500 via-cyan-400 to-teal-300 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
      />
      {children}
    </div>
  );
}

export function TimelineDot() {
  return (
    <motion.span
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="absolute top-1.5 -left-[calc(2rem+5px)] h-2.5 w-2.5 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 shadow-[0_0_0_4px_#0a0a0a,0_0_16px_rgba(34,211,238,0.8)]"
    />
  );
}
