"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./Reveal";

const LINKS = [
  { label: "Client work", id: "client-work" },
  { label: "Work", id: "work" },
  { label: "Side quests", id: "side-quests" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
];

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...LINKS.map((l) => l.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <motion.nav
          className="nav-shell"
          aria-label="Primary navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Link href="/#top" className="wordmark title-3" aria-label="Mazeen Chawdhury, home" onClick={() => setOpen(false)}>
            <span className="wordmark-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <span>mazeen</span>
          </Link>
          <div className="nav-links">
            {LINKS.map((link) => (
              <Link key={link.id} href={`/#${link.id}`} className="title-4" aria-current={active === link.id ? "true" : undefined}>
                {active === link.id && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ duration: 0.5, ease: EASE }} />
                )}
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
          <Link className="nav-cta button-sm" href="/#contact">
            Get in touch
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <ul>
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4), ease: EASE }}
                >
                  <Link
                    href={`/#${link.id}`}
                    className="heading-3"
                    aria-current={active === link.id ? "true" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(LINKS.length * 0.06, 0.4), ease: EASE }}
            >
              <Link href="/#contact" className="btn btn-primary button-md" onClick={() => setOpen(false)}>
                Get in touch
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
