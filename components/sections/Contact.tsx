"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CONTACTS = [
  {
    label: "GitHub",
    value: "github.com/MokshBuddhadev",
    href: "https://github.com/MokshBuddhadev",
    icon: "GH",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mokshbuddhadev12",
    href: "https://linkedin.com/in/mokshbuddhadev12",
    icon: "LI",
  },
  {
    label: "Email",
    value: "mokshbuddhadev@gmail.com",
    href: "mailto:mokshbuddhadev@gmail.com",
    icon: "EM",
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const children = content.querySelectorAll("[data-reveal]");

    if (reduced) {
      gsap.set(children, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(children, { opacity: 0, y: 30 });

    const ctx = gsap.context(() => {
      gsap.to(children, {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: content, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        padding: "clamp(64px, 10vw, 128px) 24px",
        borderTop: "1px solid var(--mist)",
      }}
    >
      <div ref={contentRef} className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 64,
          }}
          className="contact-grid"
        >
          {/* Left column */}
          <div>
            <h2
              data-reveal
              className="font-display"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                fontWeight: 600,
                lineHeight: 1.05,
                color: "var(--ink)",
                marginBottom: 32,
              }}
            >
              Let&apos;s build
              <br />
              something real.
            </h2>

            {/* Status readout — mono labels */}
            <div
              data-reveal
              className="font-mono"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                fontSize: "0.78rem",
                letterSpacing: "0.06em",
              }}
            >
              <p style={{ color: "var(--slate)" }}>
                <span style={{ color: "var(--ink)", fontWeight: 500 }}>
                  LOCATION:
                </span>{" "}
                Jaipur, IN
              </p>
              <p style={{ color: "var(--slate)" }}>
                <span style={{ color: "var(--ink)", fontWeight: 500 }}>
                  GRADUATING:
                </span>{" "}
                2027
              </p>
              <p style={{ color: "var(--ink)", fontWeight: 500 }}>
                <span>STATUS:</span>{" "}
                <span style={{ color: "var(--signal)" }}>
                  Available for ML/GenAI internships
                </span>
              </p>
            </div>

            {/* Resume download — Signal button */}
            <div data-reveal style={{ marginTop: 32 }}>
              <a
                href="/Moksh_Resume.pdf"
                download="Moksh_Buddhadev_Resume.pdf"
                className="btn btn-signal magnetic-hover"
              >
                <span>Download Resume</span>
                <span>↓</span>
              </a>
            </div>
          </div>

          {/* Right column — social links */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {CONTACTS.map(({ label, value, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={label}
                data-reveal
                className="magnetic-hover"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid var(--mist)",
                  padding: "24px 0",
                  transition:
                    "border-color 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--mist)";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      letterSpacing: "0.1em",
                      color: "var(--slate)",
                      width: 24,
                      textTransform: "uppercase",
                    }}
                  >
                    {icon}
                  </span>
                  <span
                    className="font-display"
                    style={{
                      fontSize: "clamp(1rem, 2vw, 1.25rem)",
                      fontWeight: 500,
                      color: "var(--ink)",
                    }}
                  >
                    {value}
                  </span>
                </div>

                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--slate)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <footer
          data-reveal
          className="font-mono"
          style={{
            marginTop: 96,
            paddingTop: 24,
            borderTop: "1px solid var(--mist)",
            fontSize: "0.72rem",
            color: "var(--slate)",
            letterSpacing: "0.04em",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p>© {new Date().getFullYear()} Moksh Buddhadev</p>
          <div style={{ display: "flex", gap: 24 }}>
            {CONTACTS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  color: "var(--slate)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--slate)";
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </footer>
      </div>

      <style jsx global>{`
        @media (min-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
