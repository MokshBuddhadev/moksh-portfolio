"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { PROJECTS } from "@/lib/projects-data";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const items = track.querySelectorAll("article");

    if (reduced) {
      gsap.set(items, { opacity: 1, x: 0 });
      return;
    }

    // Slide from left, staggered
    gsap.set(items, { opacity: 0, x: -40 });

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(items, {
        start: "top 85%",
        onEnter: (elements) => {
          gsap.to(elements, {
            opacity: 1,
            x: 0,
            stagger: 0.07,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="projects" style={{ scrollMarginTop: "8rem" }}>
      <div style={{ marginBottom: 48 }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(2.25rem, 5vw, 3rem)",
            fontWeight: 600,
            lineHeight: 1.1,
            color: "var(--ink)",
          }}
        >
          Selected Work
        </h2>
      </div>

      <div ref={trackRef}>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.index} {...project} />
        ))}
      </div>
    </section>
  );
}
