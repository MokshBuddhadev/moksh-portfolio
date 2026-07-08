"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const INTERESTS = [
  "Agentic observability patterns",
  "LLM evaluation methodology (RAGAS, DeepEval)",
  "LoRA fine-tuning for domain adaptation",
  "Custom CUDA kernels for ML ops",
  "AI security & adversarial robustness",
];

export function Research() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    if (!left || !right) return;

    if (reduced) {
      gsap.set([left, right], { opacity: 1, x: 0 });
      return;
    }

    // Slide from sides
    gsap.set(left, { opacity: 0, x: -40 });
    gsap.set(right, { opacity: 0, x: 40 });

    const ctx = gsap.context(() => {
      gsap.to(left, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.to(right, {
        opacity: 1,
        x: 0,
        duration: 0.7,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="research"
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
          Research & Exploration
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 24,
        }}
        className="research-grid"
      >
        {/* Left card — IN PROGRESS */}
        <div
          ref={leftRef}
          className="card"
          style={{ padding: "clamp(32px, 4vw, 48px)" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            {/* Status dot: solid Signal, soft scale pulse */}
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--signal)",
                animation: "dot-pulse 2.5s ease-in-out infinite",
                flexShrink: 0,
              }}
            />
            <span className="eyebrow">In Progress</span>
          </div>

          <h3
            className="font-display"
            style={{
              fontSize: "1.75rem",
              fontWeight: 600,
              color: "var(--ink)",
              marginBottom: 8,
            }}
          >
            NeuroTrace
          </h3>

          <p
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.6,
              color: "var(--slate)",
              marginBottom: 24,
            }}
          >
            AI Evaluation & Observability Platform for RAG and agentic systems.
          </p>

          {/* Tech tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 32,
            }}
          >
            {["FastAPI", "Next.js", "PostgreSQL", "Qdrant", "Prometheus"].map(
              (tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Pipeline diagram */}
          <svg
            viewBox="0 0 400 80"
            style={{ width: "100%", maxWidth: 400 }}
            aria-hidden="true"
          >
            {/* RAG Pipeline */}
            <rect
              x="10"
              y="20"
              width="100"
              height="40"
              rx="8"
              fill="var(--paper)"
              stroke="var(--mist)"
              strokeWidth="1.5"
            />
            <text
              x="60"
              y="44"
              textAnchor="middle"
              fill="var(--slate)"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              RAG Pipeline
            </text>

            {/* Arrow 1 */}
            <line
              x1="115"
              y1="40"
              x2="145"
              y2="40"
              stroke="var(--mist)"
              strokeWidth="1.5"
              markerEnd="url(#arrow-research)"
            />

            {/* Evaluation — active stage, Signal fill */}
            <rect
              x="150"
              y="20"
              width="100"
              height="40"
              rx="8"
              fill="var(--signal)"
            />
            <text
              x="200"
              y="44"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
              fontWeight="bold"
            >
              Evaluation
            </text>

            {/* Arrow 2 */}
            <line
              x1="255"
              y1="40"
              x2="285"
              y2="40"
              stroke="var(--mist)"
              strokeWidth="1.5"
              markerEnd="url(#arrow-research)"
            />

            {/* Dashboard */}
            <rect
              x="290"
              y="20"
              width="100"
              height="40"
              rx="8"
              fill="var(--paper)"
              stroke="var(--mist)"
              strokeWidth="1.5"
            />
            <text
              x="340"
              y="44"
              textAnchor="middle"
              fill="var(--slate)"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              Dashboard
            </text>

            <defs>
              <marker
                id="arrow-research"
                markerWidth="6"
                markerHeight="6"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6" fill="var(--slate)" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Right column — borderless, CURRENTLY READING INTO */}
        <div
          ref={rightRef}
          style={{
            padding: "clamp(32px, 4vw, 48px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span className="eyebrow" style={{ marginBottom: 32, display: "block" }}>
              Currently reading into
            </span>

            <ul style={{ marginTop: 24 }}>
              {INTERESTS.map((item) => (
                <li
                  key={item}
                  className="font-mono"
                  style={{
                    display: "flex",
                    alignItems: "start",
                    gap: 12,
                    fontSize: "0.9rem",
                    color: "var(--ink)",
                    padding: "12px 0",
                    borderBottom: "1px solid var(--mist)",
                  }}
                >
                  <span style={{ color: "var(--signal)", flexShrink: 0, marginTop: 2 }}>
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p
            className="font-mono"
            style={{
              marginTop: 32,
              fontSize: "0.82rem",
              color: "var(--slate)",
              maxWidth: "30ch",
              lineHeight: 1.5,
            }}
          >
            Depth-first exploration. Always building toward the next
            breakthrough.
          </p>
        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 768px) {
          .research-grid {
            grid-template-columns: 45fr 55fr !important;
          }
        }
      `}</style>
    </section>
  );
}
