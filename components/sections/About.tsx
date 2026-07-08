"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MetricPill } from "@/components/ui/MetricPill";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const body = bodyRef.current;
    const stats = statsRef.current;
    if (!section || !heading || !body || !stats) return;

    if (reduced) {
      gsap.set([heading, body, stats], { opacity: 1, y: 0 });
      gsap.set(heading, { clipPath: "inset(0 0 0 0)" });
      return;
    }

    gsap.set(heading, { clipPath: "inset(0 0 100% 0)", opacity: 1 });
    gsap.set(body, { opacity: 0, y: 30 });
    gsap.set(stats, { opacity: 0, y: 30 });

    const ctx = gsap.context(() => {
      // Clip-reveal for heading
      gsap.to(heading, {
        clipPath: "inset(0 0 0% 0)",
        duration: 0.7,
        ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 75%" },
      });

      // Fade-up for body
      gsap.to(body, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 70%" },
      });

      // Scale-in for stats
      gsap.to(stats, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: stats, start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="about" style={{ scrollMarginTop: "8rem" }}>
      {/* Lead statement + body — offset layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 40,
          marginBottom: 48,
        }}
      >
        <h2
          ref={headingRef}
          className="font-display"
          style={{
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            fontWeight: 600,
            lineHeight: 1.1,
            color: "var(--ink)",
            maxWidth: 700,
          }}
        >
          Building AI that earns its keep.
        </h2>

        <div
          ref={bodyRef}
          style={{
            maxWidth: "60ch",
            marginLeft: "auto",
            paddingLeft: 24,
          }}
        >
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.65,
              color: "var(--slate)",
            }}
          >
            I&apos;m a final-year CS student at Manipal University Jaipur
            obsessed with the mechanics of how language models actually work —
            not just using them, but instrumenting, evaluating, and pushing
            them. I build pipelines that ship, from RAG systems for regulatory
            compliance to NL-to-SQL engines over oceanographic datasets.
          </p>
        </div>
      </div>

      {/* Stats mosaic — uneven sizes, varied vertical position */}
      <div
        ref={statsRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16,
          alignItems: "start",
        }}
      >
        <div style={{ marginTop: 0 }}>
          <MetricPill value={8.39} label="CGPA" decimals={2} />
        </div>
        <div style={{ marginTop: 24 }}>
          <MetricPill value={0.773} label="CV-AUC — Credit Risk" decimals={4} />
        </div>
        <div style={{ marginTop: 8 }}>
          <MetricPill
            value={95}
            label="Query success — FloatChat"
            suffix="%"
            decimals={0}
          />
        </div>
        <div style={{ marginTop: 32 }}>
          <MetricPill
            value={17}
            label="Classifiers benchmarked"
            decimals={0}
          />
        </div>
      </div>
    </section>
  );
}
