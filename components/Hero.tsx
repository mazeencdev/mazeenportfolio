"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle, Copy, EnvelopeSimple, FileText, LinkedinLogo } from "@phosphor-icons/react";
import { EXPERIENCE, PROJECTS, TOOLS } from "@/data/portfolio";
import { EASE } from "./Reveal";

const CYCLE_MS = 3600;
// A steady sweep for the progress bar, not a browser default curve.
const SWEEP = [0.3, 0.1, 0.7, 0.9] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

function ShippedCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const project = PROJECTS[index];

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % PROJECTS.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <a
      className="bento-card shipped-card"
      href="#work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label={`Shipped: ${project.title}. See all shipped work`}
    >
      <div className="card-top">
        <span className="card-label caption-3">
          <span className="live-dot" /> Shipped
        </span>
        <span className="card-count caption-4 mono">
          0{index + 1}
          <span>/0{PROJECTS.length}</span>
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={project.slug}
          className="shipped-body"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div>
            <h3 className="heading-5">{project.title}</h3>
            <p className="body-6">{project.label}</p>
          </div>
          <div className="mini-browser" aria-hidden="true">
            <div className="mini-bar">
              <i />
              <i />
              <i />
              <span className="caption-5 mono">{project.slug}.app</span>
            </div>
            <div className="mini-screen">
              <motion.span className="mini-hero" initial={{ scaleX: 0.3 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }} />
              <motion.span className="mini-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.25 }} />
              <div className="mini-tiles">
                {[0, 1, 2].map((t) => (
                  <motion.span key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 + t * 0.08, ease: EASE }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="card-bottom">
        <span className="chip caption-4">{project.tags.slice(0, 2).join(" · ")}</span>
        <ArrowUpRight size={16} />
      </div>
      <div className="progress-track" aria-hidden="true">
        {PROJECTS.map((p, i) => (
          <span key={p.slug} className={i < index ? "is-done" : undefined}>
            {i === index && (
              <motion.i
                key={`${index}-${paused}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0.5 : 1 }}
                transition={{ duration: paused ? 0.3 : CYCLE_MS / 1000, ease: paused ? EASE : SWEEP }}
              />
            )}
          </span>
        ))}
      </div>
    </a>
  );
}

function NowCard() {
  const [time, setTime] = useState<string | null>(null);
  const current = EXPERIENCE.filter((e) => e.active);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
    const tick = () => setTime(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <div className="bento-card now-card">
      <div className="now-ring" aria-hidden="true">
        <svg viewBox="0 0 150 150">
          <circle className="ring-dash" cx="75" cy="75" r="70" fill="none" stroke="#313131" strokeWidth="2" strokeDasharray="2 8" />
          <circle className="ring-arc" cx="75" cy="75" r="56" fill="none" stroke="#8fd6ff" strokeWidth="3" strokeLinecap="round" strokeDasharray="70 282" />
          <circle cx="75" cy="75" r="56" fill="none" stroke="#272727" strokeWidth="1" />
        </svg>
        <span className="monogram heading-3">MC</span>
      </div>
      <div className="now-meta">
        <span className="card-label caption-3">
          <span className="live-dot" /> Now
        </span>
        <ul className="body-5">
          {current.map((e) => (
            <li key={e.company}>
              {e.role} <span>at {e.company}</span>
            </li>
          ))}
        </ul>
        <p className="now-time caption-4 mono">
          NYC <span suppressHydrationWarning>{time ?? "··:··"}</span>
        </p>
      </div>
    </div>
  );
}

function StackCard() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <div className="bento-card stack-card">
      <p className="title-3">
        The stack I ship with
        <br />
        <span className="body-6">{TOOLS.length} tools, every day</span>
      </p>
      <div className="stack-marquee" aria-label={TOOLS.join(", ")}>
        <div className="stack-track">
          {row.map((tool, i) => (
            <span key={`${tool}-${i}`} className="heading-6" aria-hidden={i >= TOOLS.length}>
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialGrid() {
  const [copied, setCopied] = useState(false);
  const email = "mazeencdev@gmail.com";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="social-grid">
      <a className="social-tile" href="https://www.linkedin.com/in/mazeenc/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedinLogo size={20} />
      </a>
      <a className="social-tile" href={`mailto:${email}`} aria-label="Email">
        <EnvelopeSimple size={20} />
      </a>
      <a className="social-tile" href="/MCResume.pdf" target="_blank" rel="noreferrer" aria-label="Résumé">
        <FileText size={20} />
      </a>
      <button className="social-tile" type="button" onClick={copy} aria-label={copied ? "Email address copied" : "Copy email address"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "ok" : "copy"} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.2, ease: EASE }}>
            {copied ? <Check size={20} weight="bold" /> : <Copy size={20} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

export default function Hero() {
  const lines = ["Hi, I'm Mazeen.", "I design and ship", "software people use."];
  return (
    <section id="top" className="hero page-width">
      <div className="hero-copy">
        <motion.div className="status-pill caption-4" {...rise(0.1)}>
          <span className="live-dot" /> Available for work
        </motion.div>
        <h1 className="heading-1">
          {lines.map((line, i) => (
            <motion.span key={line} className="h1-line gradient-text" {...rise(0.2 + i * 0.1)}>
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p className="hero-sub title-2" {...rise(0.55)}>
          A full stack engineer and designer in New York City. I build products end to end, from the database to the last
          hover state, for car dealerships, small businesses and students.
        </motion.p>
        <motion.div className="hero-actions" {...rise(0.65)}>
          <a href="#work" className="btn btn-primary button-md">
            See what I&apos;ve shipped
          </a>
          <a href="/MCResume.pdf" target="_blank" rel="noreferrer" className="btn btn-ghost button-md">
            Résumé <ArrowUpRight size={16} />
          </a>
        </motion.div>
        <motion.p className="hero-proof caption-1" {...rise(0.75)}>
          <CheckCircle size={18} weight="fill" /> Shipped for City World Ford, Hyundai and Toyota
        </motion.p>
      </div>

      <motion.div
        className="bento"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } } }}
      >
        {[<ShippedCard key="s" />, <NowCard key="n" />, <StackCard key="t" />, <SocialGrid key="g" />].map((card, i) => (
          <motion.div
            key={i}
            className={`bento-cell cell-${i}`}
            variants={{
              hidden: { opacity: 0, y: 32 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {card}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
