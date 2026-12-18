import { motion } from "framer-motion";
import { education } from "../data/content";
import SectionHeading from "./SectionHeading";
import TimelineRail, { TimelineDot } from "./TimelineRail";

export default function Education() {
  return (
    <section id="education" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="05" eyebrow="Education" title="Where I've studied" />

        <TimelineRail>
          {education.map((item, i) => (
            <motion.div
              key={item.degree + item.period}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pb-12 last:pb-0"
            >
              <TimelineDot />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.degree}
                </h3>
                <span className="font-mono text-xs text-cyan-400">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-muted">
                {item.institution}
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </TimelineRail>
      </div>
    </section>
  );
}
