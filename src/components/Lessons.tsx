"use client";
import { COPY, type Lang } from "@/data/copy";
import { SectionHead } from "./Timeline";

export function Lessons({ lang }: { lang: Lang }) {
  return (
    <section
      id="lessons"
      className="section"
      style={{ borderTop: "1px solid var(--line)", position: "relative" }}
    >
      <div className="container">
        <SectionHead
          kicker={COPY.sections.applications.kicker[lang]}
          title={COPY.sections.applications.title[lang]}
          subtitle={COPY.sections.applications.subtitle[lang]}
        />

        <div
          style={{
            marginTop: 80,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 32,
          }}
        >
          {COPY.lessons.map((group, i) => (
            <div key={i}>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--forge)",
                  marginBottom: 18,
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--line-2)",
                }}
              >
                {group.who[lang]}
              </div>
              {group.points.map((p, j) => (
                <div
                  key={j}
                  style={{
                    marginBottom: 24,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "var(--fg-3)",
                      marginBottom: 6,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {String(j + 1).padStart(2, "0")} /
                  </div>
                  <p
                    className="serif"
                    style={{
                      margin: 0,
                      fontSize: 18,
                      lineHeight: 1.45,
                      color: "var(--fg)",
                      letterSpacing: "-0.005em",
                    }}
                  >
                    {p[lang]}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
