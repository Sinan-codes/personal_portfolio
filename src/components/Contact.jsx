import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-px"
      >
        {/* Rotating gradient border */}
        <div className="animate-spin-slow absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 [background:conic-gradient(from_0deg,transparent_0%,#3b82f6_10%,#22d3ee_20%,transparent_30%,transparent_50%,#2dd4bf_60%,#3b82f6_70%,transparent_80%)]" />
        <div className="glow-card relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#0f1114]/95 p-10 text-center backdrop-blur sm:p-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000,transparent)]" />
          <div className="relative">
        <span className="font-mono text-sm uppercase tracking-widest text-cyan-400">
          Contact
        </span>
        <h2 className="font-display mx-auto mt-4 max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Let's build something <span className="text-gradient">great</span> together
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          I'm currently open to new opportunities and freelance work. Send me a
          message and I'll get back to you as soon as I can.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-400 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-cyan-500/30 transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Mail size={16} className="relative" />
            <span className="relative">{profile.email}</span>
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          {[
            { icon: FaGithub, href: profile.social.github, label: "GitHub" },
            { icon: FaLinkedin, href: profile.social.linkedin, label: "LinkedIn" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-white/40 hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
