"use client";
import { COPY, type Lang } from "@/data/copy";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line)",
        padding: "80px 0 60px",
        position: "relative",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
            gap: 60,
            alignItems: "end",
          }}
          className="footer-grid"
        >
          <div>
            <div
              className="serif"
              style={{
                fontSize: "clamp(40px, 6vw, 88px)",
                fontWeight: 500,
                lineHeight: 0.95,
                color: "var(--fg)",
                letterSpacing: "-0.02em",
                maxWidth: "14ch",
              }}
            >
              {lang === "en"
                ? "Build the next one."
                : "把下一座建起来。"}
              <span
                style={{
                  display: "inline-block",
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "var(--forge)",
                  marginLeft: 10,
                  verticalAlign: "middle",
                  boxShadow: "0 0 30px var(--forge)",
                }}
              />
            </div>
          </div>

          <div
            style={{
              fontSize: 14,
              color: "var(--fg-3)",
              lineHeight: 1.7,
            }}
          >
            <p style={{ margin: 0 }}>{COPY.footer.note[lang]}</p>
            <div style={{ marginTop: 24, display: "flex", gap: 20, flexWrap: "wrap" }}>
              <a
                href="https://psyverse.fun"
                className="mono"
                style={{
                  fontSize: 12,
                  color: "var(--fg-2)",
                  letterSpacing: "0.04em",
                  borderBottom: "1px solid var(--line-2)",
                  paddingBottom: 2,
                }}
              >
                ← psyverse.fun
              </a>
              <a
                href="https://psyverse.fun/atlas.html"
                className="mono"
                style={{
                  fontSize: 12,
                  color: "var(--fg-2)",
                  letterSpacing: "0.04em",
                  borderBottom: "1px solid var(--line-2)",
                  paddingBottom: 2,
                }}
              >
                Atlas
              </a>
              <a
                href="https://innovators.psyverse.fun"
                className="mono"
                style={{
                  fontSize: 12,
                  color: "var(--fg-2)",
                  letterSpacing: "0.04em",
                  borderBottom: "1px solid var(--line-2)",
                  paddingBottom: 2,
                }}
              >
                Innovators ↗
              </a>
            </div>
          </div>
        </div>

        <div
          className="mono"
          style={{
            marginTop: 96,
            paddingTop: 24,
            borderTop: "1px solid var(--line)",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "var(--fg-3)",
            letterSpacing: "0.08em",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span>© {new Date().getFullYear()} GEWENBO · PSYVERSE</span>
          <span>{lang === "en" ? "Built bilingual" : "双语呈现"} · EN / 中文</span>
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 800px) {
          :global(.footer-grid) {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </footer>
  );
}
