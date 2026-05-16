"use client";
import { useState } from "react";
import { INSTITUTIONS, type Institution } from "@/data/institutions";
import { COPY, type Lang } from "@/data/copy";
import { SectionHead } from "./Timeline";

export function Profiles({ lang }: { lang: Lang }) {
  return (
    <section
      id="profiles"
      className="section"
      style={{ borderTop: "1px solid var(--line)", position: "relative" }}
    >
      <div className="container">
        <SectionHead
          kicker={COPY.sections.profiles.kicker[lang]}
          title={COPY.sections.profiles.title[lang]}
          subtitle={COPY.sections.profiles.subtitle[lang]}
        />

        <div style={{ marginTop: 80, display: "flex", flexDirection: "column", gap: 24 }}>
          {INSTITUTIONS.map((inst, i) => (
            <ProfileCard key={inst.id} inst={inst} lang={lang} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileCard({
  inst,
  lang,
  index,
}: {
  inst: Institution;
  lang: Lang;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article
      id={inst.id}
      style={{
        position: "relative",
        background: "var(--bg-2)",
        border: "1px solid var(--line)",
        borderRadius: 20,
        overflow: "hidden",
        transition: "border-color 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = inst.hue + "66";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--line)";
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          background: inst.hue,
        }}
      />

      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          textAlign: "left",
          background: "transparent",
          color: "var(--fg)",
          padding: "32px 36px",
          border: "none",
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          gap: 32,
          alignItems: "center",
        }}
        className="profile-head"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            minWidth: 100,
          }}
        >
          <div
            className="mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.16em",
              color: "var(--fg-3)",
            }}
          >
            №{String(inst.rank).padStart(2, "0")}
          </div>
          <Glyph hue={inst.hue} text={inst.glyph} />
        </div>

        <div>
          <h3 className="h3 serif" style={{ color: "var(--fg)", marginBottom: 8 }}>
            {inst.name[lang]}
          </h3>
          <div
            className="mono"
            style={{
              fontSize: 12,
              color: "var(--fg-3)",
              letterSpacing: "0.06em",
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <span>{inst.founded}{inst.closed ? `–${inst.closed}` : ""}</span>
            <span>·</span>
            <span>{inst.kind[lang]}</span>
            <span>·</span>
            <span>{inst.location[lang]}</span>
          </div>
          <p
            style={{
              marginTop: 14,
              fontSize: 15,
              lineHeight: 1.55,
              color: "var(--fg-2)",
              maxWidth: "78ch",
            }}
          >
            {inst.tagline[lang]}
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <div
            className="serif"
            style={{
              fontSize: 36,
              fontWeight: 500,
              color: inst.hue,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            {inst.stat.value}
          </div>
          <div
            className="mono"
            style={{
              marginTop: 6,
              fontSize: 10,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--fg-3)",
              maxWidth: 140,
            }}
          >
            {inst.stat.label[lang]}
          </div>
          <div
            className="mono"
            style={{
              marginTop: 14,
              fontSize: 11,
              color: inst.hue,
              opacity: 0.8,
            }}
          >
            {open
              ? lang === "en" ? "Collapse —" : "收起 —"
              : lang === "en" ? "Open +" : "展开 +"}
          </div>
        </div>
      </button>

      {open && <ProfileBody inst={inst} lang={lang} />}

      <style jsx>{`
        @media (max-width: 800px) {
          :global(.profile-head) {
            grid-template-columns: 1fr !important;
            padding: 24px 24px !important;
            gap: 18px !important;
          }
        }
      `}</style>
    </article>
  );
}

function ProfileBody({ inst, lang }: { inst: Institution; lang: Lang }) {
  return (
    <div
      style={{
        padding: "0 36px 40px",
        animation: "fade-up 0.4s ease-out",
      }}
      className="profile-body"
    >
      <div
        style={{
          paddingTop: 4,
          borderTop: `1px dashed ${inst.hue}44`,
          marginTop: 12,
          paddingBottom: 24,
        }}
      />

      <p
        className="serif"
        style={{
          fontSize: "clamp(18px, 1.6vw, 22px)",
          lineHeight: 1.5,
          color: "var(--fg)",
          marginBottom: 32,
          maxWidth: "78ch",
          letterSpacing: "-0.005em",
          fontStyle: "italic",
        }}
      >
        {inst.oneliner[lang]}
      </p>

      <p
        style={{
          fontSize: 16,
          lineHeight: 1.7,
          color: "var(--fg-2)",
          maxWidth: "76ch",
          marginBottom: 40,
        }}
      >
        {inst.legacy[lang]}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 32,
        }}
      >
        <Block title={lang === "en" ? "Inventions" : "发明"} hue={inst.hue}>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {inst.inventions.map((inv, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 13,
                  color: "var(--fg-2)",
                  padding: "6px 0",
                  borderBottom: i < inst.inventions.length - 1 ? "1px solid var(--line)" : "none",
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                }}
              >
                <span style={{ color: inst.hue, fontSize: 10 }}>◆</span>
                {inv[lang]}
              </li>
            ))}
          </ul>
        </Block>

        <Block title={lang === "en" ? "Key people" : "关键人物"} hue={inst.hue}>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {inst.people.map((p, i) => (
              <li
                key={i}
                style={{
                  padding: "10px 0",
                  borderBottom: i < inst.people.length - 1 ? "1px solid var(--line)" : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 13,
                    color: "var(--fg)",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--fg-3)",
                    marginTop: 2,
                  }}
                >
                  {p.role[lang]}
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block title={lang === "en" ? "Spinoffs" : "衍生"} hue={inst.hue}>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {inst.spinoffs.map((s, i) => (
              <li
                key={i}
                style={{
                  padding: "8px 0",
                  fontSize: 13,
                  color: "var(--fg-2)",
                  borderBottom: i < inst.spinoffs.length - 1 ? "1px solid var(--line)" : "none",
                  display: "flex",
                  gap: 8,
                  alignItems: "baseline",
                }}
              >
                <span style={{ color: inst.hue, fontSize: 10 }}>→</span>
                {s[lang]}
              </li>
            ))}
          </ul>
        </Block>

        <Block title={lang === "en" ? "Culture" : "文化"} hue={inst.hue}>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              lineHeight: 1.65,
              color: "var(--fg-2)",
            }}
          >
            {inst.culture[lang]}
          </p>
        </Block>
      </div>

      {inst.quote && (
        <blockquote
          style={{
            marginTop: 40,
            padding: "28px 36px",
            background: "var(--bg-3)",
            borderLeft: `3px solid ${inst.hue}`,
            borderRadius: "0 12px 12px 0",
          }}
        >
          <p
            className="serif"
            style={{
              margin: 0,
              fontSize: "clamp(18px, 1.6vw, 22px)",
              lineHeight: 1.5,
              color: "var(--fg)",
              fontStyle: "italic",
            }}
          >
            “{inst.quote.text[lang]}”
          </p>
          <footer
            className="mono"
            style={{
              marginTop: 14,
              fontSize: 11,
              color: "var(--fg-3)",
              letterSpacing: "0.08em",
            }}
          >
            — {inst.quote.by}
          </footer>
        </blockquote>
      )}
      <style jsx>{`
        @media (max-width: 800px) {
          :global(.profile-body) {
            padding: 0 24px 32px !important;
          }
        }
      `}</style>
    </div>
  );
}

function Block({
  title,
  hue,
  children,
}: {
  title: string;
  hue: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div
        className="mono"
        style={{
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: hue,
          marginBottom: 14,
          paddingBottom: 10,
          borderBottom: "1px solid var(--line-2)",
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

function Glyph({ hue, text }: { hue: string; text: string }) {
  return (
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: 12,
        background: `linear-gradient(135deg, ${hue}22, ${hue}05)`,
        border: `1px solid ${hue}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--mono)",
        fontWeight: 600,
        fontSize: 16,
        color: hue,
        letterSpacing: "0.04em",
      }}
    >
      {text}
    </div>
  );
}
