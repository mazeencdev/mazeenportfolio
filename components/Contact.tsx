"use client";

import { ArrowUp, ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact page-width" aria-labelledby="contact-title">
        <div className="contact-card">
          <Reveal>
            <p className="eyebrow caption-3">Let&apos;s make something</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="contact-title" className="heading-1">
              Have an idea
              <br />
              worth <em>shipping?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="contact-sub body-3">Tell me what you are building, whether it is a product, a tool for your team or an idea you want to test.</p>
          </Reveal>
          <Reveal delay={0.16} className="contact-actions">
            <a className="btn btn-primary button-md" href="mailto:mazeencdev@gmail.com">
              <EnvelopeSimple size={18} /> Email me
            </a>
            <a className="btn btn-ghost button-md" href="https://www.linkedin.com/in/mazeenc/" target="_blank" rel="noreferrer">
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>
      <footer className="page-width site-footer caption-5">
        <p>© {new Date().getFullYear()} Mazeen Chawdhury · New York City</p>
        <nav aria-label="Footer">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith("mailto") ? undefined : "_blank"}
              rel={link.url.startsWith("mailto") ? undefined : "noreferrer"}
            >
              {link.label}
            </a>
          ))}
          <a href="#top">
            Back to top <ArrowUp size={12} />
          </a>
        </nav>
      </footer>
    </>
  );
}
