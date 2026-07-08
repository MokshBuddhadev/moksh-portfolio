"use client";

interface ProjectCardProps {
  index: string;
  name: string;
  descriptor: string;
  overview: string;
  metric: string;
  tags: string[];
  github: string;
}

export function ProjectCard({
  index,
  name,
  descriptor,
  overview,
  metric,
  tags,
  github,
}: ProjectCardProps) {
  return (
    <article
      className="magnetic-hover"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: 24,
        padding: "40px 0",
        borderBottom: "1px solid var(--mist)",
        transition:
          "transform 0.4s var(--ease-signature), border-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "var(--ink)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "var(--mist)";
      }}
    >
      {/* Top row: index + name + descriptor */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: "0.78rem",
            color: "var(--slate)",
            letterSpacing: "0.06em",
          }}
        >
          {index}
        </span>
        <h3
          className="font-display"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 600,
            color: "var(--ink)",
            lineHeight: 1.1,
          }}
        >
          {name}
        </h3>
        <span
          style={{
            fontSize: "0.95rem",
            color: "var(--slate)",
            fontStyle: "italic",
          }}
        >
          — {descriptor}
        </span>
      </div>

      {/* Body row: overview + meta */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 32,
          alignItems: "start",
        }}
      >
        <p
          style={{
            fontSize: "0.95rem",
            lineHeight: 1.65,
            color: "var(--slate)",
            maxWidth: "55ch",
          }}
        >
          {overview}
        </p>

        {/* Metric callout */}
        <div style={{ textAlign: "right", minWidth: 120 }}>
          <span
            className="font-display"
            style={{
              display: "block",
              fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
              fontWeight: 700,
              color: "var(--ink)",
              lineHeight: 1,
            }}
          >
            {metric}
          </span>
        </div>
      </div>

      {/* Bottom row: tags + link */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <a
          href={`https://${github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono magnetic-hover"
          style={{
            fontSize: "0.82rem",
            color: "var(--slate)",
            letterSpacing: "0.04em",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "var(--signal)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "var(--slate)";
          }}
        >
          → GitHub
        </a>
      </div>
    </article>
  );
}
