"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Research", href: "#research" },
  { label: "Beyond", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();
  const lastScrollY = useRef(0);

  // Hide/show on scroll direction
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 80);

      if (currentY > 100 && currentY > lastScrollY.current + 10) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 10 || currentY < 100) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Entrance + section observers
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    if (reduced) {
      gsap.set(nav, { y: 0, opacity: 1 });
    } else {
      gsap.set(nav, { y: -80, opacity: 0 });
    }

    const onIntro = () => {
      if (reduced) return;
      gsap.to(nav, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
    };

    window.addEventListener("hero-navbar-show", onIntro);

    const observers = NAV_LINKS.map(({ href }) => {
      const el = document.getElementById(href.replace("#", ""));
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(href.replace("#", ""));
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      observer.observe(el);
      return observer;
    });

    return () => {
      window.removeEventListener("hero-navbar-show", onIntro);
      observers.forEach((o) => o?.disconnect());
    };
  }, [reduced]);

  // Move active indicator
  useEffect(() => {
    const idx = NAV_LINKS.findIndex(
      (l) => l.href.replace("#", "") === activeSection
    );
    const linkEl = linkRefs.current[idx];
    const indicator = indicatorRef.current;

    if (!linkEl || !indicator) {
      if (indicator) indicator.style.opacity = "0";
      return;
    }

    const navEl = navRef.current;
    if (!navEl) return;
    const navRect = navEl.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();

    indicator.style.opacity = "1";
    indicator.style.left = `${linkRect.left - navRect.left + linkRect.width / 2 - 3}px`;
    indicator.style.top = `${linkRect.bottom - navRect.top + 4}px`;
  }, [activeSection]);

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: "fixed",
          left: "50%",
          top: 24,
          zIndex: 50,
          transform: `translateX(-50%) translateY(${hidden ? "-150%" : "0"})`,
          transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            borderRadius: "var(--radius-full)",
            border: "1px solid var(--mist)",
            background: scrolled
              ? "rgba(252, 252, 250, 0.85)"
              : "var(--paper)",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
            padding: "8px 16px",
            position: "relative",
            transition: "background 0.3s ease, backdrop-filter 0.3s ease",
          }}
        >
          <a
            href="#"
            className="font-display"
            style={{
              marginRight: 16,
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "var(--ink)",
            }}
          >
            MB
          </a>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
            className="nav-links-desktop"
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <a
                key={href}
                href={href}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                className="magnetic-hover font-mono"
                style={{
                  padding: "6px 16px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color:
                    activeSection === href.replace("#", "")
                      ? "var(--ink)"
                      : "var(--slate)",
                  fontWeight: 500,
                  transition: "color 0.2s ease",
                }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Active indicator dot */}
          <div
            ref={indicatorRef}
            style={{
              position: "absolute",
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--signal)",
              opacity: 0,
              transition:
                "left 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease, top 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "none",
            }}
          />

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="nav-mobile-btn"
            style={{
              display: "none",
              flexDirection: "column",
              gap: 5,
              padding: 8,
            }}
          >
            <span
              style={{
                display: "block",
                height: 1,
                width: 20,
                background: "var(--ink)",
              }}
            />
            <span
              style={{
                display: "block",
                height: 1,
                width: 20,
                background: "var(--ink)",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--paper)",
          }}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{
              position: "absolute",
              right: 24,
              top: 32,
              fontSize: "1.5rem",
              color: "var(--slate)",
            }}
          >
            ✕
          </button>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="font-display"
                style={{
                  fontSize: "2.5rem",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}

      <style jsx global>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
