"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MetricPillProps {
  value: number | string;
  label: string;
  suffix?: string;
  decimals?: number;
}

export function MetricPill({
  value,
  label,
  suffix = "",
  decimals = 0,
}: MetricPillProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const pill = pillRef.current;
    const numberEl = numberRef.current;
    if (!pill || !numberEl) return;

    if (typeof value === "string") {
      numberEl.textContent = value;
      if (reduced) return;
      const trigger = ScrollTrigger.create({
        trigger: pill,
        start: "top 85%",
        onEnter: () => {
          gsap.fromTo(
            numberEl,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.5)" }
          );
        },
      });
      return () => trigger.kill();
    }

    const obj = { val: 0 };
    const finalVal = value;

    if (reduced) {
      numberEl.textContent = `${finalVal.toFixed(decimals)}${suffix}`;
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: pill,
      start: "top 85%",
      onEnter: () => {
        gsap.to(obj, {
          val: finalVal,
          duration: 1.5,
          ease: "power3.out",
          onUpdate: () => {
            numberEl.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });

        gsap.fromTo(
          pill,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
        );
      },
    });

    return () => trigger.kill();
  }, [value, suffix, decimals, reduced]);

  const displayValue =
    typeof value === "string" ? value : `${(0).toFixed(decimals)}${suffix}`;

  return (
    <div
      ref={pillRef}
      className="card"
      style={{
        padding: "20px 24px",
        transition:
          "transform 0.3s var(--ease-snappy), border-color 0.3s ease",
      }}
    >
      <span
        ref={numberRef}
        className="font-display"
        style={{
          display: "block",
          fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
          fontWeight: 700,
          color: "var(--ink)",
          lineHeight: 1.1,
        }}
      >
        {displayValue}
      </span>
      <p
        className="font-mono"
        style={{
          marginTop: 6,
          fontSize: "0.72rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--slate)",
        }}
      >
        {label}
      </p>
    </div>
  );
}
