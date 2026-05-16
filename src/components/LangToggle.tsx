"use client";
import type { Lang } from "@/data/copy";

export function LangToggle({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  return (
    <div
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 50,
        display: "flex",
        background: "rgba(10,10,15,0.65)",
        backdropFilter: "blur(12px)",
        border: "1px solid var(--line)",
        borderRadius: 999,
        padding: 4,
        fontFamily: "var(--mono)",
        fontSize: 11,
        letterSpacing: "0.08em",
      }}
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          style={{
            background: lang === l ? "var(--fg)" : "transparent",
            color: lang === l ? "var(--bg)" : "var(--fg-2)",
            border: "none",
            padding: "6px 14px",
            borderRadius: 999,
            transition: "background 0.2s, color 0.2s",
          }}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}
