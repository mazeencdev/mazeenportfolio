"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ClipboardText, Globe, Pause, Play, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { CITY_WORLD } from "@/data/portfolio";
import Reveal, { EASE } from "./Reveal";

const C = CITY_WORLD;
const END = 27.8; // the outro card starts here

const fmt = (t: number) => `0:${String(Math.floor(t)).padStart(2, "0")}`;
const chapterAt = (t: number) => {
  let idx = -1;
  C.chapters.forEach((c, i) => {
    if (t >= c.start && t < END) idx = i;
  });
  return idx;
};

/* ---------- a state inspection report that fills itself in ---------- */
function ReportCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const fields = [
    ["VIN", C.report.vin],
    ["Stock", C.report.stock],
    ["Vehicle", C.report.car],
    ["Date", C.report.date],
  ];
  return (
    <div className="cw-report" ref={ref} aria-hidden="true">
      <div className="cw-report-head">
        <span className="caption-3">State of New York</span>
        <span className="caption-5 mono">NYVIP</span>
      </div>
      <p className="cw-report-title caption-3">Vehicle inspection report</p>
      <dl>
        {fields.map(([k, v], i) => (
          <div key={k}>
            <dt className="caption-5">{k}</dt>
            <dd className="caption-4 mono">
              {v}
              <motion.span
                className="cw-cover"
                initial={{ scaleX: 1 }}
                animate={inView ? { scaleX: 0 } : undefined}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.25, ease: EASE }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <div className="cw-report-lines">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} />
        ))}
      </div>
      <motion.span
        className="cw-stamp heading-6"
        initial={{ opacity: 0, scale: 1.6, rotate: -18 }}
        animate={inView ? { opacity: 1, scale: 1, rotate: -10 } : undefined}
        transition={{ duration: 0.5, delay: 1.5, ease: EASE }}
      >
        Pass
      </motion.span>
      <motion.span
        className="cw-scan"
        initial={{ y: 0, opacity: 0 }}
        animate={inView ? { y: [0, 168, 0], opacity: [0, 1, 0] } : undefined}
        transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
      />
    </div>
  );
}

/* ---------- the demo, with chapters you can jump between ---------- */
function Walkthrough() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(wrap, { margin: "-160px" });
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const active = chapterAt(time);
  const shown = C.chapters[Math.max(active, 0)];

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  const seek = (t: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = t;
    setTime(t);
    v.play().catch(() => {});
  };

  return (
    <div className="cw-walk" ref={wrap}>
      <div className="cw-window">
        <div className="cw-window-bar">
          <span className="cw-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="cw-url caption-5">
            <Globe size={12} /> City World Inspections
          </span>
          <span className="cw-time caption-5 mono">
            {fmt(time)} / {fmt(C.duration)}
          </span>
        </div>
        <video
          ref={video}
          src={C.video}
          poster={C.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="City World Inspections demo video"
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <div className="cw-controls">
          <button
            type="button"
            className="cw-ctrl"
            onClick={() => {
              const v = video.current;
              if (!v) return;
              if (v.paused) v.play().catch(() => {});
              else v.pause();
            }}
            aria-label={playing ? "Pause the demo" : "Play the demo"}
          >
            {playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
          </button>
          <button
            type="button"
            className="cw-ctrl"
            onClick={() => {
              const v = video.current;
              if (!v) return;
              v.muted = !v.muted;
              setMuted(v.muted);
              if (!v.muted && v.paused) v.play().catch(() => {});
            }}
            aria-label={muted ? "Turn sound on" : "Mute"}
          >
            {muted ? <SpeakerSlash size={14} /> : <SpeakerHigh size={14} />}
          </button>
        </div>
      </div>

      <div className="cw-chapters" role="group" aria-label="Jump to a part of the demo">
        {C.chapters.map((c, i) => {
          const next = C.chapters[i + 1]?.start ?? END;
          const fill = Math.min(Math.max((time - c.start) / (next - c.start), 0), 1);
          return (
            <button
              key={c.label}
              type="button"
              className={`cw-chapter${i === active ? " is-on" : ""}`}
              onClick={() => seek(c.start + 0.05)}
              aria-pressed={i === active}
            >
              <span className="cw-track" aria-hidden="true">
                <span style={{ transform: `scaleX(${i < active ? 1 : i === active ? fill : 0})` }} />
              </span>
              <span className="caption-4 mono cw-chapter-num">0{i + 1}</span>
              <span className="title-4">{c.label}</span>
            </button>
          );
        })}
      </div>

      <div className="cw-caption" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={shown.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <h4 className="heading-5">{shown.title}</h4>
            <p className="body-6">{shown.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function CityWorld() {
  return (
    <section id="client-work" className="section page-width cw" aria-labelledby="cw-title">
      <div className="cw-top">
        <Reveal className="cw-intro">
          <p className="eyebrow caption-3 cw-eyebrow">
            <span className="live-dot" /> Client work · In production
          </p>
          <h2 id="cw-title" className="heading-2">
            City World <em>Inspections</em>
          </h2>
          <p className="cw-tagline title-1">{C.tagline}</p>
          <p className="cw-summary body-3">{C.summary}</p>
          <ul className="cw-stores" aria-label="Dealerships using it">
            {C.stores.map((s) => (
              <li key={s} className="caption-1">
                <ClipboardText size={14} /> City World {s}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="cw-report-wrap">
          <ReportCard />
        </Reveal>
      </div>

      <Reveal>
        <Walkthrough />
      </Reveal>

      <div className="cw-benefits">
        <Reveal>
          <p className="eyebrow caption-3">What it changed</p>
          <h3 className="heading-4">Less paperwork on the lot. Faster answers at the desk.</h3>
        </Reveal>
        <div className="cw-rows">
          {C.benefits.map((b, i) => (
            <motion.div
              key={b.title}
              className="cw-row"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
            >
              <span className="cw-who caption-4 mono">
                0{i + 1} · {b.who}
              </span>
              <h4 className="title-1">{b.title}</h4>
              <p className="body-6">{b.body}</p>
            </motion.div>
          ))}
        </div>
        <p className="cw-stack caption-4 mono">{C.stack.join("  ·  ")}</p>
      </div>
    </section>
  );
}
