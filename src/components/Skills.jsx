import { motion } from "framer-motion";
import { Code2, Database, LayoutTemplate, Server, Wrench } from "lucide-react";
import { marqueeSkills, skills } from "../data/content";
import SectionHeading from "./SectionHeading";

const groupIcons = {
  Frontend: LayoutTemplate,
  Backend: Server,
  "Data & Infra": Database,
  Tooling: Wrench,
};

export default function Skills() {
  const loop = [...marqueeSkills, ...marqueeSkills];

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="Tools I reach for"
          description="A snapshot of the languages, frameworks, and infrastructure I work with most."
        />
      </div>

      <div className="relative mb-16 overflow-hidden border-y border-line py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {loop.map((skill, i) => (
            <span
              key={i}
              className="font-display text-2xl font-medium text-white/20"
            >
              {skill} <span className="text-cyan-500/40">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => {
          const Icon = groupIcons[group.group] ?? Code2;
          return (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glow-card group rounded-2xl border border-line bg-surface/60 p-6 backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-teal-400/20 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon size={20} className="text-cyan-300" />
                </div>
                <span className="font-mono text-xs text-white/25">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display mt-5 text-sm font-semibold uppercase tracking-wide text-white">
                {group.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
