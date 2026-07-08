"use client";

import { useEffect, useRef, useState } from "react";

export function CursorTrail() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const [mounted, setMounted] = useState(false);
  const isHovering = useRef(false);
  const hoverLabel = useRef("");

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    setMounted(true);
    document.documentElement.classList.add("no-native-cursor");

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      dotPos.current.x = lerp(dotPos.current.x, mouse.current.x, 0.25);
      dotPos.current.y = lerp(dotPos.current.y, mouse.current.y, 0.25);
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.15);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.15);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        const scale = isHovering.current ? 1.6 : 1;
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%) scale(${scale})`;
      }

      if (labelRef.current) {
        labelRef.current.style.opacity =
          isHovering.current && hoverLabel.current ? "1" : "0";
        if (hoverLabel.current) {
          labelRef.current.textContent = hoverLabel.current;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const onEnterInteractive = (e: Event) => {
      isHovering.current = true;
      const el = e.currentTarget as HTMLElement;
      if (el.tagName === "A") {
        const href = el.getAttribute("href") || "";
        if (href.endsWith(".pdf")) {
          hoverLabel.current = "SAVE";
        } else if (href.startsWith("http") || href.startsWith("mailto")) {
          hoverLabel.current = "OPEN";
        } else {
          hoverLabel.current = "VIEW";
        }
      } else {
        hoverLabel.current = "";
      }
    };

    const onLeaveInteractive = () => {
      isHovering.current = false;
      hoverLabel.current = "";
    };

    const bindInteractive = () => {
      document
        .querySelectorAll("a, button, [role='button']")
        .forEach((el) => {
          el.removeEventListener("mouseenter", onEnterInteractive);
          el.removeEventListener("mouseleave", onLeaveInteractive);
          el.addEventListener("mouseenter", onEnterInteractive);
          el.addEventListener("mouseleave", onLeaveInteractive);
        });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);
    bindInteractive();

    const observer = new MutationObserver(bindInteractive);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      document.documentElement.classList.remove("no-native-cursor");
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Trailing ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 9999,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1.5px solid var(--mist)",
          pointerEvents: "none",
          transition:
            "border-color 0.3s ease, width 0.3s ease, height 0.3s ease",
          willChange: "transform",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-hidden="true"
      >
        <span
          ref={labelRef}
          className="font-mono"
          style={{
            fontSize: 8,
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ink)",
            opacity: 0,
            transition: "opacity 0.2s ease",
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
        />
      </div>

      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 9999,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "var(--ink)",
          pointerEvents: "none",
          willChange: "transform",
        }}
        aria-hidden="true"
      />
    </>
  );
}
