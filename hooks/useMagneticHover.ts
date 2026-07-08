"use client";

import { useEffect, useRef } from "react";

export function useMagneticHover<T extends HTMLElement = HTMLElement>(
  strength: number = 0.3,
  radius: number = 40
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    el.classList.add("magnetic-hover");

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = Math.max(rect.width, rect.height) / 2 + radius;

      if (dist < maxDist) {
        const pull = Math.pow(1 - dist / maxDist, 2) * strength;
        el.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
      } else if (el.style.transform) {
        el.style.transform = "";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (el) el.style.transform = "";
    };
  }, [strength, radius]);

  return ref;
}
