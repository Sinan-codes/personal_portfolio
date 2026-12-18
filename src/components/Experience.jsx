import { motion } from "framer-motion";
import { experience } from "../data/content";
import SectionHeading from "./SectionHeading";
import TimelineRail, { TimelineDot } from "./TimelineRail";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="02" eyebrow="Experience" title="Where I've worked" />

        <TimelineRail>
          {experience.map((item, i) => (
            <motion.div
              key={item.role + item.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pb-12 last:pb-0"
            >
              <TimelineDot />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.role}
                </h3>
                <span className="font-mono text-xs text-cyan-400">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-muted">
                {item.company}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {item.description}
              </p>
              {item.highlights?.length > 0 && (
                <ul className="mt-3 max-w-2xl space-y-1.5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-cyan-400"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </TimelineRail>
      </div>
    </section>
  );
}
