"use client";
import { COPY, type Lang } from "@/data/copy";
import { STATS } from "@/data/institutions";

export function Hero({ lang }: { lang: Lang }) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 0 80px",
        overflow: "hidden",
      }}
    >
      <BackgroundRings />
      <div className="grid-bg" />
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="kicker" style={{ marginBottom: 32 }}>
          {COPY.hero.eyebrow[lang]}
        </div>
        <h1
          className="h1 serif"
          style={{
            color: "var(--fg)",
            maxWidth: "14ch",
            position: "relative",
          }}
        >
          {COPY.hero.title[lang]}
          <span
            style={{
              display: "inline-block",
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "var(--forge)",
              marginLeft: 12,
              verticalAlign: "middle",
              boxShadow: "0 0 40px var(--forge)",
              animation: "float 4s ease-in-out infinite",
            }}
          />
        </h1>
        <p
          className="lede"
          style={{
            marginTop: 32,
            maxWidth: "62ch",
          }}
        >
          {COPY.hero.subtitle[lang]}
        </p>

        <div style={{ display: "flex", gap: 14, marginTop: 56, flexWrap: "wrap" }}>
          <a href="#profiles" className="btn">
            {COPY.hero.cta[lang]} →
          </a>
          <a href="#patterns" className="btn btn-ghost">
            {COPY.hero.secondary[lang]}
          </a>
        </div>

        <div
          style={{
            marginTop: 96,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 32,
            borderTop: "1px solid var(--line)",
            paddingTop: 32,
          }}
        >
          {STATS.map((s) => (
            <div key={s.value}>
              <div
                className="serif"
                style={{
                  fontSize: "clamp(36px, 4vw, 56px)",
                  fontWeight: 500,
                  color: "var(--gold)",
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {s.value}
              </div>
              <div
                className="mono"
                style={{
                  marginTop: 8,
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--fg-3)",
                }}
              >
                {s.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ScrollCue lang={lang} />
    </section>
  );
}

function BackgroundRings() {
  return (
    <svg
      style={{
        position: "absolute",
        right: "-20%",
        top: "10%",
        width: "120%",
        height: "120%",
        opacity: 0.35,
        pointerEvents: "none",
      }}
      viewBox="0 0 1000 1000"
      aria-hidden
    >
      <defs>
        <radialGradient id="rg" cx="60%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="1000" fill="url(#rg)" />
      {[120, 200, 280, 380, 480, 580].map((r, i) => (
        <circle
          key={r}
          cx="600"
          cy="400"
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? "#ff6b35" : "#fbbf24"}
          strokeOpacity={0.18 - i * 0.02}
          strokeWidth={1}
          strokeDasharray={i % 2 === 0 ? "0" : "4 6"}
        />
      ))}
      <circle cx="600" cy="400" r="6" fill="#ff6b35" />
    </svg>
  );
}

function ScrollCue({ lang }: { lang: Lang }) {
  return (
    <div
      className="mono"
      style={{
        position: "absolute",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: 10,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "var(--fg-3)",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <span
        style={{
          width: 1,
          height: 28,
          background: "var(--fg-3)",
          display: "inline-block",
        }}
      />
      {lang === "en" ? "Scroll" : "向下滚动"}
    </div>
  );
}
