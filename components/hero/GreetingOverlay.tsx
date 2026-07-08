"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function GreetingOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const greetingRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const greeting = greetingRef.current;
    const name = nameRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    if (!greeting || !name || !subtitle || !cta) return;

    if (reduced) {
      gsap.set([greeting, subtitle, cta], { opacity: 1, y: 0 });
      gsap.set(name, { clipPath: "inset(0 0 0 0)" });
      const bot = document.getElementById("companion-bot");
      if (bot) gsap.set(bot, { opacity: 1, scale: 1 });
      window.dispatchEvent(new Event("hero-navbar-show"));
      return;
    }

    // Initial states
    gsap.set(greeting, { opacity: 0, y: 20 });
    gsap.set(name, { clipPath: "inset(0 100% 0 0)" });
    gsap.set(subtitle, { opacity: 0, y: 20 });
    gsap.set(cta, { opacity: 0, y: 20 });

    const playAnimation = () => {
      const tl = gsap.timeline();

      // Step 1 (0.0–0.6s): Bot settles in
      tl.to(
        "#companion-bot",
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        0
      );

      // Step 2 (0.7–1.3s): Greeting fades up
      tl.to(
        greeting,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        0.7
      );

      // Step 3 (1.3–2.0s): Name clip-path wipe reveal
      tl.to(
        name,
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.7,
          ease: "power4.out",
        },
        1.3
      );

      // Step 4 (2.0–2.4s): Tagline fades up
      tl.to(
        subtitle,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        2.0
      );

      // Step 5 (2.3–2.7s): CTAs fade up
      tl.to(
        cta,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        2.3
      );

      // Show navbar after hero sequence
      tl.call(() => {
        window.dispatchEvent(new Event("hero-navbar-show"));
      });
    };

    window.addEventListener("preloader-complete", playAnimation, {
      once: true,
    });

    return () => {
      window.removeEventListener("preloader-complete", playAnimation);
    };
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 clamp(24px, 5vw, 96px)",
      }}
    >
      <div style={{ maxWidth: 900 }}>
        {/* Greeting */}
        <p
          ref={greetingRef}
          className="font-mono"
          style={{
            fontSize: "0.85rem",
            color: "var(--slate)",
            letterSpacing: "0.04em",
            marginBottom: 24,
          }}
        >
          Hey, good to see you.
        </p>

        {/* Name */}
        <h1
          ref={nameRef}
          className="font-display"
          style={{
            fontSize: "clamp(3rem, 8vw, 7rem)",
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            clipPath: "inset(0 100% 0 0)",
          }}
        >
          Moksh
          <br />
          Buddhadev.
        </h1>

        {/* Tagline */}
        <p
          ref={subtitleRef}
          style={{
            marginTop: 32,
            maxWidth: 520,
            fontSize: "1.1rem",
            lineHeight: 1.6,
            color: "var(--slate)",
          }}
        >
          Building intelligent systems and pushing the boundaries of
          what&apos;s possible with AI.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          style={{
            marginTop: 40,
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <a href="#projects" className="btn btn-primary magnetic-hover">
            Explore Work →
          </a>
          <a
            href="/Moksh_Resume.pdf"
            download="Moksh_Buddhadev_Resume.pdf"
            className="btn btn-outline magnetic-hover"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
    </div>
  );
}
