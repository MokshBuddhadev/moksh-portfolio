"use client";

import { useEffect, useRef, useState } from "react";

export function Bot() {
  const outerRef = useRef<HTMLDivElement>(null);
  const transformRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const [isWaving, setIsWaving] = useState(false);
  const [isPerked, setIsPerked] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Irregular blink timing
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleBlink = () => {
      const delay = 2500 + Math.random() * 3500;
      timeoutId = setTimeout(() => {
        setBlinking(true);
        setTimeout(() => setBlinking(false), 150);
        scheduleBlink();
      }, delay);
    };

    scheduleBlink();
    return () => clearTimeout(timeoutId);
  }, []);

  // Cursor tracking, parallax, footer wave, interactive perk-up
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setIsMobile(isTouch);

    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      if (!transformRef.current) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      posRef.current.x = lerp(
        posRef.current.x,
        mouseRef.current.x,
        0.04
      );
      posRef.current.y = lerp(
        posRef.current.y,
        mouseRef.current.y,
        0.04
      );

      // Ambient parallax — drift opposite mouse
      const px = -(posRef.current.x / window.innerWidth - 0.5) * 12;
      const py = -(posRef.current.y / window.innerHeight - 0.5) * 8;

      // Clamped rotation following mouse
      const rect = transformRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dx = mouseRef.current.x - cx;
      const rotation = Math.max(
        -12,
        Math.min(12, (dx / window.innerWidth) * 25)
      );

      transformRef.current.style.transform = `translate(${px}px, ${py}px) rotate(${rotation}deg)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    // Footer wave cameo
    const footer = document.getElementById("contact");
    let footerObs: IntersectionObserver | null = null;
    if (footer) {
      footerObs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsWaving(true);
            setTimeout(() => setIsWaving(false), 1500);
            footerObs?.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      footerObs.observe(footer);
    }

    // Perk up on interactive hover
    const onEnter = () => setIsPerked(true);
    const onLeave = () => setIsPerked(false);
    const bindPerks = () => {
      document.querySelectorAll("a, button, [role='button']").forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };
    bindPerks();
    const mutObs = new MutationObserver(bindPerks);
    mutObs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
      footerObs?.disconnect();
      mutObs.disconnect();
    };
  }, []);

  const eyeRx = isPerked ? 5.5 : 4.5;
  const eyeRy = blinking ? 0.5 : isPerked ? 5.5 : 4.5;
  const botSize = isMobile ? 48 : 64;

  return (
    <div
      id="companion-bot"
      ref={outerRef}
      style={{
        position: "fixed",
        top: isMobile ? 20 : "14vh",
        right: isMobile ? 20 : "8vw",
        zIndex: 30,
        pointerEvents: "none",
        opacity: 0,
        transform: "scale(0.5)",
      }}
      aria-hidden="true"
    >
      <div ref={transformRef}>
        <div
          style={{
            animation: "bot-bob 3.2s ease-in-out infinite",
            animationDelay: "0.4s",
          }}
        >
          <svg
            viewBox="0 0 80 100"
            width={botSize}
            height={botSize * 1.25}
            style={{ overflow: "visible" }}
          >
            {/* Antenna stem */}
            <line
              x1="40"
              y1="18"
              x2="40"
              y2="6"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Antenna tip */}
            <circle
              cx="40"
              cy="4"
              r="3"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
            />

            {/* Body */}
            <rect
              x="12"
              y="18"
              width="56"
              height="58"
              rx="16"
              fill="var(--paper)"
              stroke="var(--ink)"
              strokeWidth="2"
            />

            {/* Left eye */}
            <ellipse
              cx="28"
              cy="42"
              rx={eyeRx}
              ry={eyeRy}
              fill="var(--signal)"
            />

            {/* Right eye */}
            <ellipse
              cx="52"
              cy="42"
              rx={eyeRx}
              ry={eyeRy}
              fill="var(--signal)"
            />

            {/* Mouth */}
            <path
              d="M 30 58 Q 40 63 50 58"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Left arm */}
            <line
              x1="12"
              y1="48"
              x2="4"
              y2="54"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Right arm — waves at footer */}
            <g
              style={{
                transformOrigin: "68px 48px",
                animation: isWaving
                  ? "bot-wave 1.2s ease-in-out"
                  : "none",
              }}
            >
              <line
                x1="68"
                y1="48"
                x2="76"
                y2="42"
                stroke="var(--ink)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
