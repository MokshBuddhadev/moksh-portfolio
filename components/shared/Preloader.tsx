"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    // Session-scoped: play once per session
    if (sessionStorage.getItem("preloader-played")) {
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("preloader-complete"));
      setDone(true);
      return;
    }

    // Skip entirely under reduced motion
    if (reduced) {
      sessionStorage.setItem("preloader-played", "1");
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("preloader-complete"));
      setDone(true);
      return;
    }

    const container = containerRef.current;
    const counter = counterRef.current;
    if (!container || !counter) return;

    document.body.style.overflow = "hidden";

    const tl = gsap.timeline();
    const progress = { val: 0 };

    // Counter: 0 → 100 over 1.6s
    tl.to(progress, {
      val: 100,
      duration: 1.6,
      ease: "power3.inOut",
      onUpdate: () => {
        counter.textContent = `${Math.round(progress.val)}`;
      },
    });

    // Hold at 100 for 200ms
    tl.to({}, { duration: 0.2 });

    // Slide overlay up — hero entrance starts 150ms before this finishes
    tl.to(container, {
      yPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
    });

    // Fire preloader-complete at 650ms into the 800ms slide (= 150ms before end)
    tl.call(
      () => {
        window.dispatchEvent(new Event("preloader-complete"));
      },
      [],
      "<+=0.65"
    );

    // Cleanup after slide completes
    tl.call(() => {
      document.body.style.overflow = "";
      sessionStorage.setItem("preloader-played", "1");
      setDone(true);
    });

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [reduced]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "var(--paper)",
        pointerEvents: "auto",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
        padding: "clamp(32px, 6vw, 64px)",
      }}
    >
      <span
        ref={counterRef}
        className="font-mono"
        style={{
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 500,
          color: "var(--ink)",
          fontVariantNumeric: "tabular-nums",
          lineHeight: 1,
        }}
      >
        0
      </span>
    </div>
  );
}
