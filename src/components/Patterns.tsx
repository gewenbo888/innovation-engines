"use client";
import { COPY, type Lang } from "@/data/copy";
import { SectionHead } from "./Timeline";

export function Patterns({ lang }: { lang: Lang }) {
  return (
    <section
      id="patterns"
      className="section"
      style={{ borderTop: "1px solid var(--line)", position: "relative" }}
    >
      <div className="container">
        <SectionHead
          kicker={COPY.sections.patterns.kicker[lang]}
          title={COPY.sections.patterns.title[lang]}
          subtitle={COPY.sections.patterns.subtitle[lang]}
        />

        <div
          style={{
            marginTop: 80,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 20,
          }}
        >
          {COPY.patterns.map((p, i) => (
            <div
              key={i}
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                borderRadius: 16,
                padding: 32,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  color: "var(--gold)",
                  marginBottom: 16,
                }}
              >
                0{i + 1}
              </div>
              <h3
                className="serif"
                style={{
                  fontSize: 22,
                  fontWeight: 500,
                  color: "var(--fg)",
                  margin: 0,
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                {p.title[lang]}
              </h3>
              <p
                style={{
                  marginTop: 14,
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "var(--fg-2)",
                }}
              >
                {p.body[lang]}
              </p>
              <div
                className="mono"
                style={{
                  marginTop: 18,
                  paddingTop: 14,
                  borderTop: "1px dashed var(--line-2)",
                  fontSize: 11,
                  color: "var(--fg-3)",
                  letterSpacing: "0.04em",
                }}
              >
                {p.example[lang]}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 100 }}>
          <div className="kicker" style={{ marginBottom: 20 }}>
            {lang === "en" ? "Three myths that don't hold up" : "三个不成立的神话"}
          </div>

          <div
            style={{
              marginTop: 32,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 16,
            }}
          >
            {COPY.myths.map((m, i) => (
              <div
                key={i}
                style={{
                  padding: 28,
                  borderRadius: 12,
                  border: "1px dashed var(--line-2)",
                  background: "transparent",
                }}
              >
                <h4
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: 13,
                    color: "var(--rose)",
                    letterSpacing: "0.04em",
                    textTransform: "none",
                  }}
                >
                  {m.title[lang]}
                </h4>
                <p
                  style={{
                    marginTop: 12,
                    marginBottom: 0,
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "var(--fg-2)",
                  }}
                >
                  {m.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
