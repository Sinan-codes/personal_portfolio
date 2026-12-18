import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { Check, Mail, RotateCcw, ScanSearch, Sparkles, TriangleAlert } from "lucide-react";
import { fitGaps, fitSkills, profile } from "../data/content";
import SectionHeading from "./SectionHeading";

const SAMPLE_JD = `We're hiring a Full Stack Developer to build AI-powered product features.

You will:
- Build responsive UIs with React and TypeScript
- Design REST APIs in Python (FastAPI) backed by PostgreSQL
- Ship LLM features such as RAG search over customer documents
- Containerize services with Docker and deploy to AWS via CI/CD

Nice to have: Redis, WebSockets, Kubernetes.`;

const STAGES = [
  "Tokenizing job description…",
  "Extracting required skills…",
  "Cross-referencing projects & experience…",
  "Computing match score…",
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/#]/g, "\\$&");
const hasTerm = (text, term) =>
  new RegExp(`(?<![a-z0-9])${escape(term)}(?![a-z0-9])`, "i").test(text);

function analyze(text) {
  const matched = fitSkills.filter((s) => s.aliases.some((a) => hasTerm(text, a)));
  const gaps = fitGaps.filter((g) => hasTerm(text, g));
  const total = matched.length + gaps.length;
  // Matched skills weigh more than gaps: transferable skills close gaps fast.
  const score = total === 0 ? 0 : Math.round((matched.length / (matched.length + gaps.length * 0.6)) * 100);
  return { matched, gaps, score: Math.min(score, 99), empty: total === 0 };
}

function verdict(score) {
  if (score >= 85) return { label: "Excellent fit", tone: "text-emerald-400" };
  if (score >= 65) return { label: "Strong fit", tone: "text-cyan-400" };
  if (score >= 40) return { label: "Good fit, quick ramp-up", tone: "text-blue-400" };
  return { label: "Stretch role, eager to learn", tone: "text-amber-400" };
}

function ScoreRing({ score }) {
  const [shown, setShown] = useState(0);
  const r = 52;
  const c = 2 * Math.PI * r;

  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [score]);

  return (
    <div className="relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="fit-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" stroke="#2a2a2a" strokeWidth="8" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#fit-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * score) / 100 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.45))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-semibold text-white">{shown}%</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">match</span>
      </div>
    </div>
  );
}

export default function FitCheck() {
  const [jd, setJd] = useState("");
  const [phase, setPhase] = useState("idle"); // idle | scanning | done
  const [stage, setStage] = useState(0);
  const [result, setResult] = useState(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    if (!jd.trim()) return;
    timers.current.forEach(clearTimeout);
    setPhase("scanning");
    setStage(0);
    STAGES.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStage(i), i * 550));
    });
    timers.current.push(
      setTimeout(() => {
        setResult(analyze(jd));
        setPhase("done");
      }, STAGES.length * 550 + 200),
    );
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setPhase("idle");
    setResult(null);
  };

  const v = result && verdict(result.score);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    "Let's talk about a role",
  )}&body=${encodeURIComponent(
    `Hi ${profile.shortName},\n\nYour portfolio Fit Check scored ${result?.score ?? ""}% against our role. Let's talk!\n\n---\n${jd.slice(0, 1200)}`,
  )}`;

  return (
    <section id="fit" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Hiring?"
          title={
            <>
              Check if I fit your role <span className="text-gradient">in 3 seconds</span>
            </>
          }
          description="Paste a job description and this page scores it against my skills and projects. It uses the same idea as the ATS scorer I'm building at work, and it runs in your browser, so nothing is uploaded."
        />

        <div className="glow-card grid overflow-hidden rounded-3xl border border-line bg-surface/60 backdrop-blur lg:grid-cols-2">
          {/* Input */}
          <div className="relative border-b border-line p-6 sm:p-8 lg:border-r lg:border-b-0">
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="jd" className="font-mono text-xs uppercase tracking-widest text-muted">
                job_description.txt
              </label>
              <button
                type="button"
                onClick={() => setJd(SAMPLE_JD)}
                className="font-mono text-xs text-cyan-400 transition-colors hover:text-cyan-300"
              >
                use sample →
              </button>
            </div>
            <div className="relative">
              <textarea
                id="jd"
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the job description here…"
                rows={11}
                className="w-full resize-none rounded-xl border border-line bg-ink/60 p-4 font-mono text-sm leading-relaxed text-white/90 placeholder:text-muted/60 focus:border-cyan-500/60 focus:outline-none"
              />
              {phase === "scanning" && (
                <motion.div
                  className="pointer-events-none absolute inset-x-0 h-16 rounded-xl bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent"
                  initial={{ top: "-10%" }}
                  animate={{ top: ["-10%", "90%", "-10%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
            <button
              type="button"
              onClick={run}
              disabled={!jd.trim() || phase === "scanning"}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-400 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ScanSearch size={16} />
              {phase === "scanning" ? "Analyzing…" : "Analyze fit"}
            </button>
          </div>

          {/* Output */}
          <div className="relative min-h-[22rem] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {phase === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-ink/60">
                    <Sparkles className="text-cyan-400" size={22} />
                  </div>
                  <p className="max-w-xs text-sm text-muted">
                    Your results will appear here: a match score, the skills that overlap, and
                    where I've used each one in real work.
                  </p>
                </motion.div>
              )}

              {phase === "scanning" && (
                <motion.ul
                  key="scan"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col justify-center gap-3 font-mono text-sm"
                >
                  {STAGES.map((s, i) => (
                    <li
                      key={s}
                      className={`flex items-center gap-3 transition-opacity duration-300 ${
                        i <= stage ? "opacity-100" : "opacity-20"
                      }`}
                    >
                      {i < stage ? (
                        <Check size={14} className="text-emerald-400" />
                      ) : (
                        <span
                          className={`h-3.5 w-3.5 rounded-full border-2 border-cyan-400 ${
                            i === stage ? "animate-spin border-t-transparent" : ""
                          }`}
                        />
                      )}
                      <span className={i <= stage ? "text-white" : "text-muted"}>{s}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              {phase === "done" && result && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {result.empty ? (
                    <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                      <p className="text-white">I couldn't find any technical requirements in that text.</p>
                      <p className="mt-2 text-sm text-muted">
                        Try pasting the full job description, including the requirements section.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col items-center gap-6 sm:flex-row">
                        <ScoreRing score={result.score} />
                        <div>
                          <p className={`font-display text-2xl font-semibold ${v.tone}`}>{v.label}</p>
                          <p className="mt-1 text-sm text-muted">
                            {result.matched.length} matching skill{result.matched.length !== 1 && "s"}
                            {result.gaps.length > 0 &&
                              ` · ${result.gaps.length} to ramp up on`}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <a
                              href={mailto}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-ink transition-transform hover:scale-105"
                            >
                              <Mail size={13} /> Send me this role
                            </a>
                            <button
                              type="button"
                              onClick={reset}
                              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs text-muted transition-colors hover:border-white/40 hover:text-white"
                            >
                              <RotateCcw size={13} /> Try another
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-7">
                        <p className="mb-2.5 font-mono text-xs uppercase tracking-widest text-muted">
                          Matched, with where I've used it
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {result.matched.map((s, i) => (
                            <motion.span
                              key={s.name}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + i * 0.05 }}
                              title={s.where}
                              className="group inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300"
                            >
                              <Check size={12} />
                              {s.name}
                              <span className="hidden text-emerald-300/60 sm:inline">· {s.where}</span>
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      {result.gaps.length > 0 && (
                        <div className="mt-5">
                          <p className="mb-2.5 font-mono text-xs uppercase tracking-widest text-muted">
                            Not on my list yet, but I pick tools up quickly
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {result.gaps.map((g) => (
                              <span
                                key={g}
                                className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs capitalize text-amber-300"
                              >
                                <TriangleAlert size={12} />
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
