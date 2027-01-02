"use client";
import { COPY, type Lang } from "@/data/copy";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <>
      <section id="psyverse-sovereign-funnel" style={{ maxWidth: 1180, margin: "0 auto 48px", padding: "0 24px" }}>
        <div style={{ border: "1px solid var(--line)", borderRadius: 14, padding: 28, background: "rgba(128,128,128,0.05)" }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--fg-3)", marginBottom: 8 }}>
            {lang === "zh" ? "主权数字底座" : "Sovereign Infrastructure"}
          </div>
          <h2 className="serif" style={{ fontSize: "clamp(22px,2.5vw,28px)", margin: "0 0 10px" }}>
            {lang === "zh" ? "别再让 12% 平台抽成吞噬你的现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--fg-2)", margin: "0 0 18px" }}>
            {lang === "zh"
              ? "经过 29 天 180 轮实测 133 款在线工具，所以我们将 133 个 MCP/x402 接口、131 套自托管源码包（$59 立省 $2,630，单买 $2,689）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。"
              : "After 29 days testing 133 live tools across 180 runs, we open-sourced all 133 MCP/x402 APIs and bundled 131 self-hosted kits ($59 vs $2,689 — save $2,630) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours."}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12, marginBottom: 14 }}>
            <a href="https://psyverse.fun/pay?src=innovation-engines&sku=master" target="_blank" rel="noopener noreferrer" style={{ display: "block", border: "1px solid var(--line)", borderRadius: 10, padding: "14px 16px", textDecoration: "none", color: "inherit" }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-3)" }}>{lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</div>
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=innovation-engines" target="_blank" rel="noopener noreferrer" style={{ display: "block", border: "1px solid var(--line)", borderRadius: 10, padding: "14px 16px", textDecoration: "none", color: "inherit" }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-3)" }}>{lang === "zh" ? "生产源码合辑 · $59 对比 $2,689" : "PRODUCTION BUNDLE · $59 VS $2,689"}</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{lang === "zh" ? "Sovereign AI Hub（133 工具 · 131 源码包）→" : "Sovereign AI Hub (133 Tools · 131 Kits) →"}</div>
            </a>
          </div>
          <div className="mono" style={{ display: "flex", flexWrap: "wrap", gap: 18, fontSize: 12, color: "var(--fg-3)" }}>
            <a href="https://psyverse.fun/pay?src=innovation-engines&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>{lang === "zh" ? "自贩机 131 件套 ($59) →" : "Unlock 131-Kit ($59) →"}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=innovation-engines" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>{lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=innovation-engines&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>{lang === "zh" ? "⚡ $9 核心 5 件套 Starter ↗" : "⚡ $9 Top-5 Starter Pack ↗"}</a>
            <a href="https://psyverse.fun/payment?src=innovation-engines" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>{lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}</a>
          </div>
        </div>
      </section>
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
    </>
  );
}
