import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TerminalSquare, X } from "lucide-react";
import { about, education, experience, profile, projects, skills } from "../data/content";

const PROMPT = `guest@${profile.shortName.toLowerCase()}:~$`;

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const openUrl = (url) => window.open(url, "_blank", "noopener,noreferrer");

const BANNER = [
  { t: `Welcome to ${profile.name}'s portfolio shell.`, c: "text-white" },
  { t: "Type 'help' to see commands, or press Tab to autocomplete.", c: "text-muted" },
];

const COMMANDS = {
  help: {
    desc: "List available commands",
    run: () => [
      ...Object.entries(COMMANDS)
        .filter(([, v]) => !v.hidden)
        .map(([k, v]) => ({ t: `  ${k.padEnd(12)}${v.desc}`, c: "text-white/80" })),
      { t: "Tip: try 'sudo hire-me' 😉", c: "text-muted" },
    ],
  },
  whoami: {
    desc: "Who is this guy?",
    run: () => [
      { t: `${profile.name}: ${profile.title}`, c: "text-cyan-400" },
      { t: profile.tagline, c: "text-white/80" },
    ],
  },
  about: {
    desc: "A short bio",
    run: () => [
      ...about.paragraphs.map((p) => ({ t: p, c: "text-white/80" })),
      { t: about.stats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join("  ·  "), c: "text-teal-300" },
    ],
  },
  skills: {
    desc: "Tech stack, grouped",
    run: () =>
      skills.map((g) => ({ t: `${g.group.padEnd(14)}${g.items.join(", ")}`, c: "text-white/80" })),
  },
  projects: {
    desc: "Featured projects ('open <name>' to launch)",
    run: () =>
      projects.flatMap((p) => [
        { t: `▸ ${p.title}  [${p.tags.join(", ")}]`, c: "text-cyan-400" },
        { t: `  ${p.description}`, c: "text-white/70" },
      ]),
  },
  experience: {
    desc: "Work history",
    run: () =>
      experience.flatMap((e) => [
        { t: `${e.role} @ ${e.company}  (${e.period})`, c: "text-cyan-400" },
        ...e.highlights.map((h) => ({ t: `  • ${h}`, c: "text-white/70" })),
      ]),
  },
  education: {
    desc: "Degrees",
    run: () =>
      education.map((e) => ({ t: `${e.degree}, ${e.institution} (${e.period})`, c: "text-white/80" })),
  },
  contact: {
    desc: "How to reach me",
    run: () => [
      { t: `email     ${profile.email}`, c: "text-white/80" },
      { t: `github    ${profile.social.github}`, c: "text-white/80" },
      { t: `linkedin  ${profile.social.linkedin}`, c: "text-white/80" },
      { t: "Run 'email' to open a draft.", c: "text-muted" },
    ],
  },
  open: {
    desc: "Open a project demo, e.g. 'open cortex'",
    run: (arg) => {
      const p = projects.find((x) => x.title.toLowerCase() === arg?.toLowerCase());
      if (!p) return [{ t: `usage: open <${projects.map((x) => x.title.toLowerCase()).join("|")}>`, c: "text-amber-400" }];
      openUrl(p.href);
      return [{ t: `Launching ${p.title}…`, c: "text-emerald-400" }];
    },
  },
  repo: {
    desc: "Open a project's source, e.g. 'repo cortex'",
    run: (arg) => {
      const p = projects.find((x) => x.title.toLowerCase() === arg?.toLowerCase());
      if (!p) return [{ t: `usage: repo <${projects.map((x) => x.title.toLowerCase()).join("|")}>`, c: "text-amber-400" }];
      openUrl(p.repo);
      return [{ t: `Opening ${p.title} on GitHub…`, c: "text-emerald-400" }];
    },
  },
  email: {
    desc: "Compose an email to me",
    run: () => {
      window.location.href = `mailto:${profile.email}`;
      return [{ t: "Opening your mail client…", c: "text-emerald-400" }];
    },
  },
  github: { desc: "Open GitHub", run: () => (openUrl(profile.social.github), [{ t: "Opening GitHub…", c: "text-emerald-400" }]) },
  linkedin: { desc: "Open LinkedIn", run: () => (openUrl(profile.social.linkedin), [{ t: "Opening LinkedIn…", c: "text-emerald-400" }]) },
  fit: {
    desc: "Check my fit against your job description",
    run: (_, close) => (close(), setTimeout(() => scrollTo("fit"), 150), [{ t: "→ Fit Check", c: "text-emerald-400" }]),
  },
  clear: { desc: "Clear the screen", run: () => "CLEAR" },
  exit: { desc: "Close the terminal", run: (_, close) => (close(), []) },
  sudo: {
    hidden: true,
    run: (arg) =>
      arg === "hire-me"
        ? [
            { t: "[sudo] password for recruiter: ********", c: "text-muted" },
            { t: "✔ Permission granted. Excellent decision.", c: "text-emerald-400" },
            { t: `Next step: email ${profile.email} and we'll take it from there 🚀`, c: "text-cyan-400" },
          ]
        : [{ t: "Nice try. This incident will be reported. 🙃", c: "text-amber-400" }],
  },
  ls: { hidden: true, run: () => [{ t: "about/  experience/  skills/  projects/  education/  fit/  contact/", c: "text-cyan-400" }] },
  cd: {
    hidden: true,
    run: (arg, close) => {
      const id = arg?.replace(/\/$/, "");
      if (!id || !document.getElementById(id)) return [{ t: `cd: no such section: ${arg ?? ""}`, c: "text-amber-400" }];
      close();
      setTimeout(() => scrollTo(id), 150);
      return [];
    },
  },
  rm: { hidden: true, run: () => [{ t: "Permission denied: this portfolio is production. 😅", c: "text-amber-400" }] },
};

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState(BANNER);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "`" && !typing) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-terminal", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-terminal", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const close = () => setOpen(false);

  const execute = (raw) => {
    const cmd = raw.trim();
    const echo = { t: `${PROMPT} ${cmd}`, c: "text-white", prompt: true };
    if (!cmd) return setLines((l) => [...l, echo]);
    setHistory((h) => [cmd, ...h]);
    setHIdx(-1);
    const [name, ...rest] = cmd.split(/\s+/);
    const entry = COMMANDS[name.toLowerCase()];
    const out = entry
      ? entry.run(rest.join(" ") || undefined, close)
      : [{ t: `command not found: ${name}. Type 'help'.`, c: "text-red-400" }];
    if (out === "CLEAR") return setLines([]);
    setLines((l) => [...l, echo, ...out]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      execute(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(hIdx + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = hIdx - 1;
      setHIdx(Math.max(next, -1));
      setInput(next < 0 ? "" : history[next]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const [first, second] = input.split(/\s+/);
      if (second !== undefined && ["open", "repo"].includes(first)) {
        const p = projects.find((x) => x.title.toLowerCase().startsWith(second.toLowerCase()));
        if (p) setInput(`${first} ${p.title.toLowerCase()}`);
        return;
      }
      const matches = Object.keys(COMMANDS).filter((k) => !COMMANDS[k].hidden && k.startsWith(input));
      if (matches.length === 1) setInput(matches[0] + " ");
      else if (matches.length > 1)
        setLines((l) => [...l, { t: matches.join("   "), c: "text-muted" }]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        aria-label="Open terminal"
        className="group fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full border border-line bg-surface/80 py-2.5 pr-4 pl-3 font-mono text-xs text-muted shadow-xl backdrop-blur transition-colors hover:border-cyan-500/50 hover:text-white"
      >
        <TerminalSquare size={16} className="text-cyan-400" />
        <span className="hidden sm:inline">Open terminal</span>
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] sm:inline">⌘K</kbd>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-label="Portfolio terminal"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-[#0c0c0c]/95 shadow-2xl shadow-cyan-500/10"
              onClick={() => inputRef.current?.focus()}
            >
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <button onClick={close} aria-label="Close" className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="ml-3 flex-1 font-mono text-xs text-muted">
                  {profile.shortName.toLowerCase()}@portfolio: ~
                </span>
                <button onClick={close} aria-label="Close terminal" className="text-muted hover:text-white">
                  <X size={16} />
                </button>
              </div>

              <div
                ref={bodyRef}
                className="h-[min(26rem,60svh)] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
              >
                {lines.map((l, i) => (
                  <p key={i} className={`whitespace-pre-wrap break-words ${l.c}`}>
                    {l.prompt ? (
                      <>
                        <span className="text-emerald-400">{PROMPT}</span>
                        {l.t.slice(PROMPT.length)}
                      </>
                    ) : (
                      l.t
                    )}
                  </p>
                ))}
                <div className="flex items-center">
                  <span className="shrink-0 text-emerald-400">{PROMPT}</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoComplete="off"
                    aria-label="Terminal input"
                    className="ml-2 flex-1 bg-transparent text-white caret-cyan-400 outline-none"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
