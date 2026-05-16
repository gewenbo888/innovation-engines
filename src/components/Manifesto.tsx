"use client";
import { COPY, type Lang } from "@/data/copy";

export function Manifesto({ lang }: { lang: Lang }) {
  return (
    <section className="section" style={{ position: "relative" }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.6fr)",
            gap: 80,
            alignItems: "start",
          }}
          className="manifesto-grid"
        >
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>
              {lang === "en" ? "Manifesto" : "宣言"}
            </div>
            <h2 className="h2 serif">{COPY.manifesto.title[lang]}</h2>
          </div>
          <div>
            <p
              className="serif"
              style={{
                fontSize: "clamp(20px, 1.8vw, 28px)",
                lineHeight: 1.5,
                color: "var(--fg-2)",
                fontWeight: 400,
                letterSpacing: "-0.005em",
              }}
            >
              {COPY.manifesto.body[lang]}
            </p>
          </div>
        </div>
      </div>
      <style jsx>{`
        @media (max-width: 900px) {
          :global(.manifesto-grid) {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
