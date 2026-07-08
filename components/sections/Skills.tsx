"use client";

import { useEffect, useRef, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SKILLS, SKILL_COLORS, SKILL_GROUP_LABELS, SKILL_GROUPS } from "@/lib/skills-data";
import type { SkillGroup } from "@/types";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  name: string;
  group: SkillGroup;
  color: string;
  targetX: number;
  targetY: number;
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const hoveredRef = useRef<number>(-1);
  const rafRef = useRef<number>(0);
  const isVisibleRef = useRef(false);
  const reduced = useReducedMotion();

  // Initialize nodes
  const initNodes = useCallback(
    (width: number, height: number) => {
      const padding = 60;
      const nodes: Node[] = SKILLS.map((skill) => {
        const r = 4 + Math.random() * 4;
        return {
          x: padding + Math.random() * (width - padding * 2),
          y: padding + Math.random() * (height - padding * 2),
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: r,
          name: skill.name,
          group: skill.group,
          color: SKILL_COLORS[skill.group],
          targetX: padding + Math.random() * (width - padding * 2),
          targetY: padding + Math.random() * (height - padding * 2),
        };
      });
      nodesRef.current = nodes;
    },
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    // Size canvas to section
    const resize = () => {
      const rect = section.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);

      if (nodesRef.current.length === 0) {
        initNodes(rect.width, rect.height);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    resize();

    // Intersection observer — pause when off-screen
    const intObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intObserver.observe(section);

    // Mouse tracking relative to canvas
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;

      // Check hover
      hoveredRef.current = -1;
      for (let i = 0; i < nodesRef.current.length; i++) {
        const n = nodesRef.current[i];
        const dx = mouseRef.current.x - n.x;
        const dy = mouseRef.current.y - n.y;
        if (Math.sqrt(dx * dx + dy * dy) < n.radius + 12) {
          hoveredRef.current = i;
          break;
        }
      }
    };

    const onLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      hoveredRef.current = -1;
    };

    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);

    // Simplex-like random perturbation
    let time = 0;
    const noise = (t: number, seed: number) =>
      Math.sin(t * 0.7 + seed * 100) * 0.3 +
      Math.sin(t * 1.3 + seed * 47) * 0.2;

    // Animation loop
    const connectionThreshold = 150;
    const isMobile = window.matchMedia("(pointer: coarse)").matches;

    const animate = () => {
      if (!isVisibleRef.current && !reduced) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const nodes = nodesRef.current;
      time += 0.008;

      if (!reduced) {
        // Update positions
        const padding = 40;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];

          // Random perturbation
          n.vx += noise(time, i) * 0.02;
          n.vy += noise(time + 100, i) * 0.02;

          // Damping
          n.vx *= 0.995;
          n.vy *= 0.995;

          // Speed limit
          const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
          if (speed > 0.8) {
            n.vx = (n.vx / speed) * 0.8;
            n.vy = (n.vy / speed) * 0.8;
          }

          n.x += n.vx;
          n.y += n.vy;

          // Soft boundary steering
          if (n.x < padding) n.vx += 0.05;
          if (n.x > w - padding) n.vx -= 0.05;
          if (n.y < padding) n.vy += 0.05;
          if (n.y > h - padding) n.vy -= 0.05;

          // Mouse repulsion
          const dx = n.x - mouseRef.current.x;
          const dy = n.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80 && dist > 0) {
            const force = (80 - dist) / 80 * 0.3;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }
      }

      // Draw connections — check nearby neighbors only
      const maxChecks = isMobile ? 8 : nodes.length;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const limit = Math.min(maxChecks, nodes.length);
        for (let j = i + 1; j < limit; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionThreshold) {
            const opacity =
              (1 - dist / connectionThreshold) *
              (hoveredRef.current === i || hoveredRef.current === j
                ? 0.4
                : 0.1);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(10, 10, 10, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isHovered = hoveredRef.current === i;
        const r = isHovered ? n.radius * 1.5 : n.radius;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        // Tooltip for hovered node
        if (isHovered) {
          ctx.font = `500 11px var(--font-mono), ui-monospace, monospace`;
          ctx.fillStyle = "rgba(10, 10, 10, 0.9)";
          ctx.textAlign = "center";

          const textWidth = ctx.measureText(n.name).width;
          const tx = n.x;
          const ty = n.y - r - 14;

          // Tooltip background
          ctx.fillStyle = "var(--surface)";
          ctx.strokeStyle = "var(--mist)";
          ctx.lineWidth = 1;
          const pad = 8;
          ctx.beginPath();
          const rx = tx - textWidth / 2 - pad;
          const ry = ty - 10;
          const rw = textWidth + pad * 2;
          const rh = 20;
          const rr = 6;
          ctx.moveTo(rx + rr, ry);
          ctx.lineTo(rx + rw - rr, ry);
          ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rr);
          ctx.lineTo(rx + rw, ry + rh - rr);
          ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rr, ry + rh);
          ctx.lineTo(rx + rr, ry + rh);
          ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rr);
          ctx.lineTo(rx, ry + rr);
          ctx.quadraticCurveTo(rx, ry, rx + rr, ry);
          ctx.closePath();
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.strokeStyle = "#E7E5E0";
          ctx.stroke();

          ctx.fillStyle = "#0A0A0A";
          ctx.fillText(n.name, tx, ty + 2);
        }
      }

      if (!reduced) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    if (reduced) {
      // Static layout for reduced motion
      const cols = 5;
      const nodes = nodesRef.current;
      const cellW = (canvas.width / dpr - 80) / cols;
      nodes.forEach((n, i) => {
        n.x = 40 + (i % cols) * cellW + cellW / 2 + (Math.random() - 0.5) * 20;
        n.y = 80 + Math.floor(i / cols) * 60 + (Math.random() - 0.5) * 10;
      });
      animate(); // Draw once
    } else {
      rafRef.current = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
      intObserver.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [initNodes, reduced]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      style={{
        scrollMarginTop: "8rem",
        position: "relative",
        minHeight: 500,
      }}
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
          Technical Arsenal
        </h2>
      </div>

      {/* Canvas fills the section */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(400px, 50vh, 600px)",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            cursor: "default",
          }}
        />

        {/* Legend — fixed in corner */}
        <div
          className="card"
          style={{
            position: "absolute",
            bottom: 16,
            right: 16,
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            zIndex: 2,
          }}
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: SKILL_COLORS[group],
                  flexShrink: 0,
                }}
              />
              <span
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  letterSpacing: "0.06em",
                  color: "var(--slate)",
                  whiteSpace: "nowrap",
                }}
              >
                {SKILL_GROUP_LABELS[group]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
