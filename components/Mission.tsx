"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, MapPin } from "@phosphor-icons/react";
import { ABOUT, HERO, MISSION } from "@/data/portfolio";
import Reveal from "./Reveal";

/**
 * Tagline reveal: every word starts muted and lights up, in reading order,
 * once it crosses a trigger line 40% above the bottom of the viewport.
 */
export default function Mission() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const words = MISSION.split(" ");

  useEffect(() => {
    const root = textRef.current;
    if (!root) return;
    const spans = Array.from(root.querySelectorAll<HTMLSpanElement>(".tagline-word"));
    const observer = new IntersectionObserver(
      (entries) => {
        // Words that cross together (one visual line) still light one after another.
        const changed = entries
          .map((entry) => ({ el: entry.target as HTMLSpanElement, lit: entry.isIntersecting || entry.boundingClientRect.top < 0 }))
          .sort((a, b) => spans.indexOf(a.el) - spans.indexOf(b.el));
        let step = 0;
        changed.forEach(({ el, lit }) => {
          if (lit === el.classList.contains("is-lit")) return;
          el.style.transitionDelay = lit ? `${step++ * 45}ms` : "0ms";
          el.classList.toggle("is-lit", lit);
        });
      },
      { rootMargin: "0px 0px -40% 0px", threshold: 0 },
    );
    spans.forEach((span) => observer.observe(span));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="tagline page-width" aria-labelledby="mission-label">
      <div className="tagline-band">
        <p id="mission-label" className="eyebrow caption-3">
          My mission
        </p>
        <p ref={textRef} className="tagline-text heading-2">
          {words.map((word, i) => (
            <span key={i} className="tagline-word">
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
      <div className="about-row">
        <Reveal>
          <p className="body-3">{HERO.bio2}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="about-facts caption-1">
            <li>
              <GraduationCap size={16} /> {ABOUT.school}
            </li>
            <li>
              <MapPin size={16} /> {ABOUT.location}
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
