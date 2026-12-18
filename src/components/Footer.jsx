import { motion } from "framer-motion";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line px-6 pt-16 pb-8">
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden
        className="group font-display text-outline mx-auto max-w-6xl cursor-default text-center text-[22vw] leading-[0.85] font-bold tracking-tighter select-none lg:text-[15rem]"
      >
        {profile.shortName.toUpperCase().split("").map((ch, i) => (
          <span
            key={i}
            className="inline-block transition-all duration-500 hover:-translate-y-4 hover:text-cyan-400/80 hover:[-webkit-text-stroke:1px_transparent]"
          >
            {ch}
          </span>
        ))}
      </motion.p>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="font-mono text-xs text-muted/70">
          Built with React, Tailwind & Framer Motion ·{" "}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-terminal"))}
            className="text-cyan-400/80 transition-colors hover:text-cyan-300"
          >
            press ` for a surprise
          </button>
        </p>
      </div>
    </footer>
  );
}
