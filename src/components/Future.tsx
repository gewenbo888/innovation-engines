"use client";
import { COPY, type Lang } from "@/data/copy";
import { SectionHead } from "./Timeline";

export function Future({ lang }: { lang: Lang }) {
  return (
    <section
      id="future"
      className="section"
      style={{ borderTop: "1px solid var(--line)", position: "relative" }}
    >
      <div className="container">
        <SectionHead
          kicker={COPY.sections.future.kicker[lang]}
          title={COPY.sections.future.title[lang]}
          subtitle={COPY.sections.future.subtitle[lang]}
        />

        <div
          style={{
            marginTop: 80,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 20,
          }}
        >
          {COPY.futureEngines.map((e, i) => (
            <div
              key={i}
              style={{
                background: "linear-gradient(180deg, var(--bg-2), var(--bg))",
                border: "1px solid var(--line)",
                borderRadius: 16,
                padding: 32,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  fontFamily: "var(--serif)",
                  fontSize: 96,
                  color: "var(--line)",
                  lineHeight: 0.8,
                  fontWeight: 500,
                  padding: "8px 20px",
                  pointerEvents: "none",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3
                className="serif"
                style={{
                  fontSize: 24,
                  fontWeight: 500,
                  color: "var(--fg)",
                  margin: 0,
                  position: "relative",
                }}
              >
                {e.name[lang]}
              </h3>
              <div
                className="mono"
                style={{
                  marginTop: 10,
                  fontSize: 12,
                  color: "var(--cyan)",
                  letterSpacing: "0.04em",
                }}
              >
                {e.who[lang]}
              </div>
              <p
                style={{
                  marginTop: 18,
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "var(--fg-2)",
                }}
              >
                {e.bet[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
