import { motion } from "framer-motion";

const word = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(8px)" },
  show: (i) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function SectionHeading({ index, eyebrow, title, description, align = "left" }) {
  const centered = align === "center";

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`mb-12 ${centered ? "mx-auto max-w-2xl text-center" : ""}`}
    >
      <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        {index && (
          <motion.span
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }}
            className="font-mono text-sm text-white/40"
          >
            {index}
          </motion.span>
        )}
        <motion.span
          variants={{
            hidden: { scaleX: 0 },
            show: { scaleX: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="h-px w-10 origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-300"
        />
        <motion.span
          variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { delay: 0.2 } } }}
          className="font-mono text-sm uppercase tracking-widest text-cyan-400"
        >
          {eyebrow}
        </motion.span>
      </div>

      <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
        {typeof title === "string" ? (
          title.split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span custom={i} variants={word} className="inline-block">
                {w}
                {" "}
              </motion.span>
            </span>
          ))
        ) : (
          <motion.span custom={0} variants={word} className="inline-block">
            {title}
          </motion.span>
        )}
      </h2>

      {description && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5 } } }}
          className={`mt-4 max-w-2xl text-base leading-relaxed text-muted ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
