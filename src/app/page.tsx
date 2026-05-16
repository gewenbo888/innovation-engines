"use client";
import { useEffect, useState } from "react";
import type { Lang } from "@/data/copy";
import { LangToggle } from "@/components/LangToggle";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Timeline } from "@/components/Timeline";
import { Profiles } from "@/components/Profiles";
import { Genealogy } from "@/components/Genealogy";
import { Patterns } from "@/components/Patterns";
import { Future } from "@/components/Future";
import { Lessons } from "@/components/Lessons";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ie-lang");
      if (saved === "en" || saved === "zh") setLang(saved);
      else if (navigator.language && navigator.language.toLowerCase().startsWith("zh")) {
        setLang("zh");
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ie-lang", lang);
      document.documentElement.lang = lang === "zh" ? "zh" : "en";
    } catch {}
  }, [lang]);

  return (
    <main>
      <LangToggle lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Manifesto lang={lang} />
      <Timeline lang={lang} />
      <Profiles lang={lang} />
      <Genealogy lang={lang} />
      <Patterns lang={lang} />
      <Future lang={lang} />
      <Lessons lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
