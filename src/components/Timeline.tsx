"use client";
import { useMemo, useState } from "react";
import { INSTITUTIONS } from "@/data/institutions";
import { COPY, type Lang } from "@/data/copy";

type Marker = {
  year: number;
  inst: string;
  hue: string;
  label: { en: string; zh: string };
};

const START = 1925;
const END = 2025;
const SPAN = END - START;

export function Timeline({ lang }: { lang: Lang }) {
  const markers: Marker[] = useMemo(() => {
    const out: Marker[] = [];
    for (const inst of INSTITUTIONS) {
      for (const inv of inst.inventions) {
        if (typeof inv.year === "number") {
          out.push({
            year: inv.year,
            inst: inst.name[lang === "en" ? "en" : "zh"],
            hue: inst.hue,
            label: { en: inv.en, zh: inv.zh },
          });
        }
      }
    }
    return out.sort((a, b) => a.year - b.year);
  }, [lang]);

  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="timeline"
      className="section"
      style={{ borderTop: "1px solid var(--line)", position: "relative" }}
    >
      <div className="container">
        <SectionHead
          kicker={COPY.sections.timeline.kicker[lang]}
          title={COPY.sections.timeline.title[lang]}
          subtitle={COPY.sections.timeline.subtitle[lang]}
        />

        <div
          style={{
            marginTop: 80,
            position: "relative",
            paddingTop: 80,
            paddingBottom: 80,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: 1,
              background:
                "linear-gradient(to right, transparent, var(--line-2), var(--line-2), transparent)",
            }}
          />

          {[1925, 1950, 1975, 2000, 2025].map((y) => {
            const pct = ((y - START) / SPAN) * 100;
            return (
              <div
                key={y}
                style={{
                  position: "absolute",
                  left: `${pct}%`,
                  top: "calc(50% + 18px)",
                  transform: "translateX(-50%)",
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  color: "var(--fg-3)",
                  letterSpacing: "0.08em",
                }}
              >
                {y}
              </div>
            );
          })}
          {[1925, 1950, 1975, 2000, 2025].map((y) => {
            const pct = ((y - START) / SPAN) * 100;
            return (
              <div
                key={`tick-${y}`}
                style={{
                  position: "absolute",
                  left: `${pct}%`,
                  top: "calc(50% - 6px)",
                  width: 1,
                  height: 12,
                  background: "var(--line-2)",
                }}
              />
            );
          })}

          {markers.map((m, i) => {
            const pct = ((m.year - START) / SPAN) * 100;
            const odd = i % 2 === 0;
            const isActive = active === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                style={{
                  position: "absolute",
                  left: `${pct}%`,
                  top: odd ? "calc(50% - 60px)" : "calc(50% + 28px)",
                  transform: "translateX(-50%)",
                  cursor: "pointer",
                  zIndex: isActive ? 10 : 1,
                }}
              >
                <div
                  style={{
                    width: 0,
                    height: odd ? 30 : 18,
                    borderLeft: `1px dashed ${m.hue}`,
                    margin: "0 auto",
                    opacity: isActive ? 1 : 0.5,
                  }}
                />
                <div
                  style={{
                    width: isActive ? 14 : 8,
                    height: isActive ? 14 : 8,
                    borderRadius: "50%",
                    background: m.hue,
                    margin: "0 auto",
                    boxShadow: isActive ? `0 0 24px ${m.hue}` : "none",
                    transition: "all 0.15s",
                  }}
                />
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: odd ? -88 : "auto",
                      bottom: odd ? "auto" : -88,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "var(--bg-2)",
                      border: `1px solid ${m.hue}`,
                      borderRadius: 8,
                      padding: "8px 14px",
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      maxWidth: 240,
                      lineHeight: 1.4,
                      pointerEvents: "none",
                    }}
                  >
                    <div style={{ color: m.hue, marginBottom: 4 }}>{m.year} · {m.inst}</div>
                    <div style={{ color: "var(--fg)" }}>{m.label[lang]}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 96,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {INSTITUTIONS.map((inst) => (
            <a
              key={inst.id}
              href={`#${inst.id}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 14px",
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                borderRadius: 8,
                fontFamily: "var(--mono)",
                fontSize: 12,
                color: "var(--fg-2)",
                transition: "background 0.2s, border-color 0.2s",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: inst.hue,
                  flexShrink: 0,
                }}
              />
              <span style={{ flex: 1 }}>{inst.name[lang]}</span>
              <span style={{ color: "var(--fg-3)" }}>{inst.founded}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div style={{ maxWidth: 760 }}>
      <div className="kicker" style={{ marginBottom: 20 }}>
        {kicker}
      </div>
      <h2 className="h2 serif">{title}</h2>
      {subtitle && (
        <p className="lede" style={{ marginTop: 20 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
