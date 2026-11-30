"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PROJECTS, type Project } from "@/data/portfolio";
import Reveal, { EASE } from "./Reveal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 160, damping: 18 });
  const featured = index === 0;

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const body = (
    <>
      <div className="project-info">
        <div className="project-meta caption-4 mono">
          <span>0{index + 1}</span>
          <span>{project.year}</span>
        </div>
        <h3 className={featured ? "heading-3" : "heading-4"}>{project.title}</h3>
        <p className="project-label title-4">{project.label}</p>
        <p className="project-desc body-6">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag caption-4">
              {tag}
            </span>
          ))}
        </div>
        {project.url && (
          <span className="project-link button-sm">
            Visit the live site <ArrowUpRight size={16} />
          </span>
        )}
      </div>

      <div className="project-stage" aria-hidden="true">
        <motion.div className="project-window" style={{ rotateX: rx, rotateY: ry }}>
          <div className="mini-bar">
            <i />
            <i />
            <i />
            <span className="caption-5 mono">{project.slug}.app</span>
          </div>
          <div className="window-body">
            <div className="window-nav">
              <b className="caption-3">{project.title}</b>
              <span />
              <span />
              <span />
            </div>
            <span className="window-hero" />
            <span className="window-line" />
            <span className="window-line short" />
            <div className="window-grid">
              <span />
              <span />
              <span />
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );

  const shared = {
    className: `project-card${featured ? " is-featured" : ""}`,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, delay: index * 0.08, ease: EASE },
  };

  return project.url ? (
    <motion.a href={project.url} target="_blank" rel="noreferrer" {...shared}>
      {body}
    </motion.a>
  ) : (
    <motion.article {...shared}>{body}</motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section page-width">
      <div className="section-heading">
        <Reveal>
          <p className="eyebrow caption-3">Shipped</p>
          <h2 className="heading-2">
            Things I&apos;ve built <em>and shipped</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-note body-6">
            Real tools for dealerships, small businesses and students, built end to end, from the database to the last hover state.
          </p>
        </Reveal>
      </div>
      <div className="project-grid">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
