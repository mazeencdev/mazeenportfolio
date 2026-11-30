"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowCounterClockwise,
  ArrowUpRight,
  Check,
  ClipboardText,
  Code,
  Fingerprint,
  Image as ImageIcon,
  LinkSimple,
  LockSimple,
  MagnifyingGlass,
  Sparkle,
  SpeakerHigh,
  SpeakerSlash,
  TextAlignLeft,
} from "@phosphor-icons/react";
import { STOW, type StowClip } from "@/data/portfolio";
import { EASE } from "./Reveal";

const S = STOW;
const KIND_ICON = { image: ImageIcon, text: TextAlignLeft, link: LinkSimple, code: Code, secret: LockSimple };

/* ---------- a tiny version of Stow's search ---------- */
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const subsequence = (q: string, w: string) => {
  let i = 0;
  for (const c of w) if (c === q[i]) i++;
  return i === q.length;
};
function keywordMatch(clip: StowClip, query: string) {
  const terms = words(query);
  const ws = words(clip.text);
  const flat = clip.text.toLowerCase();
  return terms.every((t) => ws.some((w) => w.startsWith(t)) || flat.includes(t) || (t.length >= 4 && ws.some((w) => subsequence(t, w))));
}
function meaningMatch(clip: StowClip, query: string) {
  return words(query).some((t) => clip.meaning?.some((m) => m.startsWith(t) || (t.length > 3 && t.startsWith(m))));
}

const mask = (s: string) => `${s.slice(0, 8)}${"•".repeat(12)}`;
const short = (s: string) => (s.length > 34 ? `${s.slice(0, 34)}…` : s);

/* ---------- the stacked wordmark: every layer is an older copy ---------- */
function Wordmark() {
  return (
    <a className="st-word" href={S.repo} target="_blank" rel="noreferrer" aria-label="Stow on GitHub">
      {[4, 3, 2, 1].map((i) => (
        <motion.span
          key={i}
          className="st-word-layer"
          aria-hidden="true"
          initial={{ x: 0, y: 0, opacity: 0 }}
          whileInView={{ x: `${-i * 0.045}em`, y: `${-i * 0.07}em`, opacity: 0.55 - i * 0.11 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15 + (4 - i) * 0.08, ease: EASE }}
        >
          stow
        </motion.span>
      ))}
      <span className="st-word-top">
        stow<span className="st-caret" aria-hidden="true" />
      </span>
      <span className="st-word-gh" aria-hidden="true">
        <ArrowUpRight size={22} weight="bold" />
      </span>
    </a>
  );
}

/* ---------- the demo video, framed like Stow's floating panel ---------- */
function Film() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(wrap, { margin: "-120px" });
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  return (
    <motion.div
      ref={wrap}
      className="st-film"
      initial={{ opacity: 0, y: 40, rotate: 1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="st-film-bar">
        <span className="st-keys" aria-hidden="true">
          <kbd>⌘</kbd>
          <kbd>⇧</kbd>
          <kbd>V</kbd>
        </span>
        <span>stow-demo.mp4</span>
        <span className="st-film-len">0:30</span>
      </div>
      <video ref={video} src={S.video} poster={S.poster} muted loop playsInline preload="metadata" aria-label="Stow demo video" />
      <button
        type="button"
        className="st-sound"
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
        {muted ? "sound off" : "sound on"}
      </button>
    </motion.div>
  );
}

/* ---------- a playable panel ---------- */
function Panel() {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [semantic, setSemantic] = useState(false);
  const [sel, setSel] = useState(0);
  const [actions, setActions] = useState(false);
  const [edited, setEdited] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [left, setLeft] = useState(60);

  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s <= 1 ? 60 : s - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return S.clips.map((clip) => ({ clip, byMeaning: false }));
    return S.clips
      .filter((c) => c.kind !== "secret")
      .map((clip) => {
        const kw = keywordMatch(clip, query);
        const mean = semantic && meaningMatch(clip, query);
        return { clip, byMeaning: !kw && mean, hit: kw || mean };
      })
      .filter((r) => r.hit);
  }, [query, semantic]);

  const current = results[Math.min(sel, results.length - 1)]?.clip;
  const textOf = (c: StowClip) => (edited[c.id] && c.transform ? c.transform.result : c.text);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((t) => (t === msg ? null : t)), 1800);
  };
  const paste = (c?: StowClip) => {
    if (!c) return;
    if (c.kind === "secret" && !revealed) return flash("Touch ID is needed to paste a secret");
    flash(`Pasted “${short(textOf(c).replace(/\s+/g, " "))}”`);
  };
  const runQuery = (q: string, sem = false) => {
    setQuery(q);
    setSemantic(sem);
    setSel(0);
    setActions(false);
    input.current?.focus();
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      paste(current);
    } else if (e.key === "Tab" && query) {
      e.preventDefault();
      setSemantic((v) => !v);
      setSel(0);
    } else if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      setActions((a) => !a);
    } else if (e.key === "Escape") {
      if (actions) setActions(false);
      else setQuery("");
    }
  };

  return (
    <div className="st-panel">
      <div className="st-search">
        <MagnifyingGlass size={16} />
        <label htmlFor="st-q" className="sr-only">
          Search the demo clipboard history
        </label>
        <input
          id="st-q"
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSel(0);
            setActions(false);
          }}
          onKeyDown={onKey}
          placeholder="Search 8 clips…"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="button" className={`st-mode${semantic ? " is-on" : ""}`} onClick={() => setSemantic((v) => !v)} aria-pressed={semantic}>
          <Sparkle size={12} weight={semantic ? "fill" : "regular"} /> meaning
        </button>
        <span className="st-count">{results.length} clips</span>
      </div>

      <ul className="st-list" role="listbox" aria-label="Clipboard history">
        <AnimatePresence initial={false}>
          {results.map(({ clip, byMeaning }, i) => {
            const Icon = KIND_ICON[clip.kind];
            const secret = clip.kind === "secret";
            const text = secret && !revealed ? mask(clip.text) : textOf(clip);
            return (
              <motion.li
                key={clip.id}
                layout
                role="option"
                aria-selected={i === sel}
                className={`st-row${i === sel ? " is-sel" : ""}${secret ? " is-secret" : ""}`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={() => setSel(i)}
                onDoubleClick={() => paste(clip)}
              >
                <span className={`st-ico k-${clip.kind}`}>
                  <Icon size={15} />
                </span>
                <span className="st-row-main">
                  <span className={`st-row-text${clip.kind === "code" && edited[clip.id] ? " is-pre" : ""}`}>{text}</span>
                  <span className="st-row-meta">
                    {clip.source} · {clip.age}
                    {secret && <> · erased in 0:{String(left).padStart(2, "0")}</>}
                  </span>
                </span>
                {byMeaning && <span className="st-pill">matched by meaning</span>}
                {secret && (
                  <button
                    type="button"
                    className="st-touch"
                    onClick={(e) => {
                      e.stopPropagation();
                      setRevealed(true);
                      setTimeout(() => setRevealed(false), 3000);
                    }}
                    aria-label="Reveal the secret with Touch ID"
                  >
                    <Fingerprint size={16} />
                  </button>
                )}
                {i < 9 && !secret && !byMeaning && <kbd className="st-num">⌘{i + 1}</kbd>}
              </motion.li>
            );
          })}
        </AnimatePresence>
        {results.length === 0 && (
          <li className="st-empty">
            <p>No clips use those words.</p>
            {!semantic ? (
              <button type="button" onClick={() => setSemantic(true)}>
                <kbd>⇥</kbd> Search by meaning instead
              </button>
            ) : (
              <button type="button" onClick={() => runQuery("")}>
                <kbd>⎋</kbd> Clear the search
              </button>
            )}
          </li>
        )}
      </ul>

      <AnimatePresence>
        {actions && current && (
          <motion.div
            className="st-actions"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p>Actions for “{short(current.text)}”</p>
            {current.transform && !edited[current.id] ? (
              <button
                type="button"
                onClick={() => {
                  setEdited((m) => ({ ...m, [current.id]: true }));
                  setActions(false);
                  flash(current.transform!.note);
                }}
              >
                <Sparkle size={14} /> {current.transform.label}
              </button>
            ) : (
              <span className="st-actions-none">
                {current.transform ? "Already cleaned up." : "Nothing to clean up here. Try the link or the JSON clip."}
              </span>
            )}
            <button type="button" onClick={() => (setActions(false), paste(current))}>
              <ClipboardText size={14} /> Paste
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="st-foot">
        <span>
          <kbd>↩</kbd> paste
        </span>
        <span>
          <kbd>⇥</kbd> meaning
        </span>
        <button type="button" onClick={() => setActions((a) => !a)} aria-expanded={actions}>
          <kbd>⌘K</kbd> actions
        </button>
        {Object.keys(edited).length > 0 && (
          <button type="button" onClick={() => setEdited({})}>
            <ArrowCounterClockwise size={12} /> reset
          </button>
        )}
        <AnimatePresence>
          {toast && (
            <motion.span
              key={toast}
              className="st-toast"
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <Check size={12} weight="bold" /> {toast}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="st-tries">
        <span>try</span>
        {S.tries.map((t) => (
          <button key={t.query} type="button" onClick={() => runQuery(t.query, !!t.semantic)}>
            “{t.query}” <em>{t.note}</em>
          </button>
        ))}
        <button type="button" onClick={() => (runQuery(""), setSel(2), setActions(true))}>
          <kbd>⌘K</kbd> <em>on a tracking link</em>
        </button>
      </div>
    </div>
  );
}

/* ---------- paste queue: copy a few, paste them in order ---------- */
function Queue() {
  const [step, setStep] = useState(0);
  const done = step >= S.queue.length;
  return (
    <div className="st-tile st-queue">
      <div className="st-tile-head">
        <span className="st-keys">
          <kbd>⌃</kbd>
          <kbd>⌘</kbd>
          <kbd>V</kbd>
        </span>
        <span className="st-badge">{S.queue.length - step} queued</span>
      </div>
      <h4>Paste queue</h4>
      <p>⌘⇧Q starts a queue. Copy a few things, then each ⌃⌘V pastes the next one, in the order you copied them. No window to open.</p>
      <div className="st-form">
        {S.queue.map((q, i) => (
          <label key={q.field}>
            <span>{q.field}</span>
            <span className={`st-field${i < step ? " is-filled" : ""}${i === step ? " is-next" : ""}`}>
              {i < step && (
                <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                  {q.value}
                </motion.span>
              )}
            </span>
          </label>
        ))}
      </div>
      <button type="button" className="st-press" onClick={() => setStep((s) => (done ? 0 : s + 1))}>
        {done ? (
          <>
            <ArrowCounterClockwise size={14} /> Start over
          </>
        ) : (
          <>
            Press <kbd>⌃⌘V</kbd>
          </>
        )}
      </button>
    </div>
  );
}

export default function StowQuest({ index }: { index: number }) {
  return (
    <article className="st">
      <div className="st-inner">
        <header className="st-head">
          <p className="st-kicker">
            <span>quest_{String(index + 1).padStart(2, "0")}</span>
            <span>{S.platform}</span>
            <span>clipboard manager</span>
          </p>
          <p className="st-live">
            <span className="st-dot" /> 0 network calls
          </p>
        </header>

        <div className="st-hero">
          <div className="st-hero-copy">
            <Wordmark />
            <p className="st-tagline">{S.tagline}</p>
            <p className="st-story">{S.story}</p>
            <a className="st-cta" href={S.repo} target="_blank" rel="noreferrer">
              <span>git clone stow</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
          <Film />
        </div>

        <div className="st-play">
          <div className="st-play-head">
            <p className="st-label">{"// try it"}</p>
            <h4>
              This panel is real. <span>Type something.</span>
            </h4>
          </div>
          <Panel />
        </div>

        <div className="st-tiles">
          {S.features.map((f, i) => (
            <motion.div
              key={f.title}
              className="st-tile"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
            >
              <div className="st-tile-head">
                <span className="st-keys">
                  {f.keys.map((k) => (
                    <kbd key={k}>{k}</kbd>
                  ))}
                </span>
                <span className="st-idx">0{i + 1}</span>
              </div>
              <h4>{f.title}</h4>
              <p>{f.body}</p>
            </motion.div>
          ))}
          <Queue />
          <div className="st-tile st-secret">
            <div className="st-tile-head">
              <span className="st-keys">
                <kbd>
                  <Fingerprint size={12} />
                </kbd>
              </span>
              <span className="st-mask">sk_live_••••••••</span>
            </div>
            <h4>Secrets stay secret</h4>
            <ul>
              {S.secrets.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="st-stats">
          {S.stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <p className="st-stack">{S.stack.join("  /  ")}</p>
      </div>
    </article>
  );
}
