"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function MusicVisual() {
  return (
    <div
      style={{
        marginTop: 32,
        display: "flex",
        height: 64,
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 3,
        opacity: 0.7,
      }}
    >
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 3,
            borderRadius: "var(--radius-full)",
            background: "var(--ink)",
            height: `${20 + (i % 5) * 8}px`,
            transformOrigin: "bottom",
            animation: "wave-bar 1.5s ease-in-out infinite alternate",
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}

function TennisVisual() {
  const arcRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const arc = arcRef.current;
    if (!arc || reduced) return;

    const length = arc.getTotalLength();
    gsap.set(arc, { strokeDasharray: length, strokeDashoffset: length });

    const trigger = ScrollTrigger.create({
      trigger: arc,
      start: "top 85%",
      onEnter: () => {
        gsap.to(arc, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "power2.inOut",
        });
      },
    });

    return () => trigger.kill();
  }, [reduced]);

  return (
    <svg
      viewBox="0 0 200 120"
      style={{ marginTop: 32, width: "100%", opacity: 0.7 }}
      aria-hidden="true"
    >
      <rect
        x="20"
        y="10"
        width="160"
        height="100"
        fill="none"
        stroke="var(--mist)"
        strokeWidth="1.5"
      />
      <line
        x1="20"
        y1="60"
        x2="180"
        y2="60"
        stroke="var(--mist)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="100"
        y1="10"
        x2="100"
        y2="60"
        stroke="var(--mist)"
        strokeWidth="1"
      />
      <line
        x1="100"
        y1="60"
        x2="100"
        y2="110"
        stroke="var(--mist)"
        strokeWidth="1"
      />
      <path
        ref={arcRef}
        d="M 40 100 Q 100 10 160 20"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      <circle cx="160" cy="20" r="4" fill="var(--ink)" />
    </svg>
  );
}

const CARDS = [
  {
    title: "I listen constantly.",
    body: "Playlist > silence, always. Music is how I think.",
    Visual: MusicVisual,
  },
  {
    title: "Federer was poetry.",
    body: "Tennis taught me that precision and aggression aren\u2019t opposites.",
    Visual: TennisVisual,
  },
];

export function Beyond() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll("article");

    if (reduced) {
      gsap.set(cards, { opacity: 1, scale: 1 });
      return;
    }

    // Scale-in reveal
    gsap.set(cards, { opacity: 0, scale: 0.95 });

    const ctx = gsap.context(() => {
      gsap.to(cards, {
        opacity: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: grid, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="beyond"
      style={{ scrollMarginTop: "8rem" }}
    >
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
          Beyond Code
        </h2>
      </div>

      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 24,
        }}
      >
        {CARDS.map(({ title, body, Visual }) => (
          <article
            key={title}
            className="card"
            style={{
              padding: "clamp(32px, 4vw, 48px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3
                className="font-display"
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  marginTop: 8,
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  color: "var(--slate)",
                }}
              >
                {body}
              </p>
            </div>
            <div>
              <Visual />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
