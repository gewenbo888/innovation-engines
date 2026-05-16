"use client";
import { useMemo, useState } from "react";
import { COPY, type Lang } from "@/data/copy";
import { SectionHead } from "./Timeline";

type Node = {
  id: string;
  label: { en: string; zh: string };
  x: number;
  y: number;
  type: "engine" | "spinoff";
  hue: string;
  size?: number;
};

type Edge = {
  from: string;
  to: string;
  label?: { en: string; zh: string };
  style?: "solid" | "dashed";
};

const NODES: Node[] = [
  // Top row: ancestors
  { id: "bell", label: { en: "Bell Labs", zh: "贝尔实验室" }, x: 100, y: 100, type: "engine", hue: "#f59e0b", size: 28 },
  { id: "shockley", label: { en: "Shockley Semi.", zh: "肖克利半导体" }, x: 240, y: 100, type: "spinoff", hue: "#f59e0b" },
  { id: "fairchild", label: { en: "Fairchild", zh: "仙童" }, x: 380, y: 100, type: "engine", hue: "#84cc16", size: 28 },
  { id: "intel", label: { en: "Intel", zh: "Intel" }, x: 480, y: 60, type: "spinoff", hue: "#84cc16" },
  { id: "amd", label: { en: "AMD", zh: "AMD" }, x: 530, y: 130, type: "spinoff", hue: "#84cc16" },
  { id: "kp", label: { en: "Kleiner Perkins", zh: "KPCB" }, x: 640, y: 90, type: "spinoff", hue: "#84cc16" },
  { id: "nvidia", label: { en: "Nvidia", zh: "Nvidia" }, x: 750, y: 130, type: "spinoff", hue: "#84cc16" },

  // PARC + Berkeley + Stanford + MIT + CMU + DARPA cluster
  { id: "darpa", label: { en: "DARPA", zh: "DARPA" }, x: 100, y: 240, type: "engine", hue: "#22d3ee", size: 28 },
  { id: "internet", label: { en: "Internet", zh: "互联网" }, x: 230, y: 240, type: "spinoff", hue: "#22d3ee" },
  { id: "gps", label: { en: "GPS", zh: "GPS" }, x: 220, y: 290, type: "spinoff", hue: "#22d3ee" },

  { id: "parc", label: { en: "Xerox PARC", zh: "施乐 PARC" }, x: 380, y: 240, type: "engine", hue: "#a855f7", size: 28 },
  { id: "apple", label: { en: "Apple Mac", zh: "苹果 Mac" }, x: 510, y: 220, type: "spinoff", hue: "#a855f7" },
  { id: "msft", label: { en: "MS Windows", zh: "微软 Windows" }, x: 510, y: 270, type: "spinoff", hue: "#a855f7" },
  { id: "adobe", label: { en: "Adobe", zh: "Adobe" }, x: 620, y: 250, type: "spinoff", hue: "#a855f7" },
  { id: "3com", label: { en: "3Com (Ethernet)", zh: "3Com（以太网）" }, x: 640, y: 200, type: "spinoff", hue: "#a855f7" },

  { id: "stanford", label: { en: "Stanford", zh: "斯坦福" }, x: 100, y: 390, type: "engine", hue: "#dc2626", size: 28 },
  { id: "hp", label: { en: "HP", zh: "惠普" }, x: 230, y: 360, type: "spinoff", hue: "#dc2626" },
  { id: "google", label: { en: "Google", zh: "Google" }, x: 230, y: 410, type: "spinoff", hue: "#dc2626" },
  { id: "cisco", label: { en: "Cisco", zh: "Cisco" }, x: 230, y: 460, type: "spinoff", hue: "#dc2626" },
  { id: "sun", label: { en: "Sun Micro.", zh: "Sun" }, x: 350, y: 440, type: "spinoff", hue: "#dc2626" },

  { id: "mit", label: { en: "MIT", zh: "MIT" }, x: 100, y: 540, type: "engine", hue: "#ec4899", size: 28 },
  { id: "rsa", label: { en: "RSA", zh: "RSA" }, x: 230, y: 540, type: "spinoff", hue: "#ec4899" },
  { id: "akamai", label: { en: "Akamai", zh: "Akamai" }, x: 230, y: 580, type: "spinoff", hue: "#ec4899" },

  { id: "cmu", label: { en: "CMU", zh: "CMU" }, x: 380, y: 540, type: "engine", hue: "#0ea5e9", size: 28 },
  { id: "berkeley", label: { en: "UC Berkeley", zh: "伯克利" }, x: 380, y: 440, type: "engine", hue: "#6366f1", size: 28 },
  { id: "bsd", label: { en: "BSD → macOS, iOS", zh: "BSD → macOS、iOS" }, x: 510, y: 410, type: "spinoff", hue: "#6366f1" },
  { id: "postgres", label: { en: "Postgres", zh: "Postgres" }, x: 510, y: 460, type: "spinoff", hue: "#6366f1" },

  { id: "dec", label: { en: "DEC", zh: "DEC" }, x: 640, y: 540, type: "engine", hue: "#94a3b8", size: 28 },
  { id: "nt", label: { en: "Windows NT", zh: "Windows NT" }, x: 780, y: 510, type: "spinoff", hue: "#94a3b8" },
  { id: "altavista", label: { en: "AltaVista", zh: "AltaVista" }, x: 780, y: 560, type: "spinoff", hue: "#94a3b8" },

  // PayPal + YC + a16z + OpenAI (bottom row)
  { id: "paypal", label: { en: "PayPal", zh: "PayPal" }, x: 100, y: 700, type: "engine", hue: "#3b82f6", size: 28 },
  { id: "tesla", label: { en: "Tesla", zh: "Tesla" }, x: 230, y: 660, type: "spinoff", hue: "#3b82f6" },
  { id: "spacex", label: { en: "SpaceX", zh: "SpaceX" }, x: 230, y: 700, type: "spinoff", hue: "#3b82f6" },
  { id: "linkedin", label: { en: "LinkedIn", zh: "LinkedIn" }, x: 230, y: 740, type: "spinoff", hue: "#3b82f6" },
  { id: "youtube", label: { en: "YouTube", zh: "YouTube" }, x: 330, y: 680, type: "spinoff", hue: "#3b82f6" },
  { id: "palantir", label: { en: "Palantir", zh: "Palantir" }, x: 330, y: 720, type: "spinoff", hue: "#3b82f6" },
  { id: "ff", label: { en: "Founders Fund", zh: "Founders Fund" }, x: 430, y: 700, type: "spinoff", hue: "#3b82f6" },

  { id: "yc", label: { en: "Y Combinator", zh: "Y Combinator" }, x: 540, y: 700, type: "engine", hue: "#f97316", size: 28 },
  { id: "stripe", label: { en: "Stripe", zh: "Stripe" }, x: 670, y: 660, type: "spinoff", hue: "#f97316" },
  { id: "airbnb", label: { en: "Airbnb", zh: "Airbnb" }, x: 670, y: 700, type: "spinoff", hue: "#f97316" },
  { id: "coinbase", label: { en: "Coinbase", zh: "Coinbase" }, x: 670, y: 740, type: "spinoff", hue: "#f97316" },
  { id: "openai", label: { en: "OpenAI", zh: "OpenAI" }, x: 800, y: 660, type: "engine", hue: "#10b981", size: 28 },
  { id: "anthropic", label: { en: "Anthropic", zh: "Anthropic" }, x: 880, y: 720, type: "spinoff", hue: "#10b981" },
  { id: "xai", label: { en: "xAI", zh: "xAI" }, x: 880, y: 670, type: "spinoff", hue: "#10b981" },

  // a16z right
  { id: "a16z", label: { en: "a16z", zh: "a16z" }, x: 800, y: 380, type: "engine", hue: "#f43f5e", size: 28 },
];

const EDGES: Edge[] = [
  { from: "bell", to: "shockley" },
  { from: "shockley", to: "fairchild" },
  { from: "fairchild", to: "intel" },
  { from: "fairchild", to: "amd" },
  { from: "fairchild", to: "kp" },
  { from: "fairchild", to: "nvidia", style: "dashed" },

  { from: "darpa", to: "internet" },
  { from: "darpa", to: "gps" },

  { from: "parc", to: "apple" },
  { from: "parc", to: "msft" },
  { from: "parc", to: "adobe" },
  { from: "parc", to: "3com" },

  { from: "stanford", to: "hp" },
  { from: "stanford", to: "google" },
  { from: "stanford", to: "cisco" },
  { from: "stanford", to: "sun" },

  { from: "mit", to: "rsa" },
  { from: "mit", to: "akamai" },

  { from: "berkeley", to: "bsd" },
  { from: "berkeley", to: "postgres" },
  { from: "berkeley", to: "sun", style: "dashed" },

  { from: "dec", to: "nt" },
  { from: "dec", to: "altavista" },

  { from: "paypal", to: "tesla" },
  { from: "paypal", to: "spacex" },
  { from: "paypal", to: "linkedin" },
  { from: "paypal", to: "youtube" },
  { from: "paypal", to: "palantir" },
  { from: "paypal", to: "ff" },

  { from: "yc", to: "stripe" },
  { from: "yc", to: "airbnb" },
  { from: "yc", to: "coinbase" },
  { from: "yc", to: "openai", style: "dashed" },

  { from: "openai", to: "anthropic" },
  { from: "openai", to: "xai", style: "dashed" },

  // Cross-pollination dashed lines
  { from: "paypal", to: "openai", style: "dashed" },
  { from: "a16z", to: "openai", style: "dashed" },
  { from: "a16z", to: "stripe", style: "dashed" },
];

export function Genealogy({ lang }: { lang: Lang }) {
  const [hover, setHover] = useState<string | null>(null);

  const nodeMap = useMemo(() => {
    const m = new Map<string, Node>();
    NODES.forEach((n) => m.set(n.id, n));
    return m;
  }, []);

  const connectedSet = useMemo(() => {
    if (!hover) return null;
    const s = new Set<string>([hover]);
    EDGES.forEach((e) => {
      if (e.from === hover) s.add(e.to);
      if (e.to === hover) s.add(e.from);
    });
    return s;
  }, [hover]);

  return (
    <section
      id="genealogy"
      className="section"
      style={{ borderTop: "1px solid var(--line)", position: "relative" }}
    >
      <div className="container">
        <SectionHead
          kicker={COPY.sections.genealogy.kicker[lang]}
          title={COPY.sections.genealogy.title[lang]}
          subtitle={COPY.sections.genealogy.subtitle[lang]}
        />

        <div
          style={{
            marginTop: 64,
            background: "var(--bg-2)",
            border: "1px solid var(--line)",
            borderRadius: 16,
            padding: 24,
            overflow: "auto",
          }}
          className="no-scrollbar"
        >
          <svg
            viewBox="0 0 1000 820"
            preserveAspectRatio="xMidYMid meet"
            style={{
              width: "100%",
              minWidth: 880,
              height: "auto",
              display: "block",
            }}
          >
            <defs>
              {Array.from(new Set(NODES.map((n) => n.hue))).map((hue) => (
                <marker
                  key={hue}
                  id={`arr-${hue.slice(1)}`}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M0,0 L0,10 L10,5 z" fill={hue} />
                </marker>
              ))}
            </defs>

            {EDGES.map((e, i) => {
              const a = nodeMap.get(e.from);
              const b = nodeMap.get(e.to);
              if (!a || !b) return null;
              const dim = connectedSet && !(connectedSet.has(a.id) && connectedSet.has(b.id));
              const dx = b.x - a.x;
              const cx1 = a.x + dx * 0.4;
              const cx2 = a.x + dx * 0.6;
              const d = `M ${a.x},${a.y} C ${cx1},${a.y} ${cx2},${b.y} ${b.x},${b.y}`;
              return (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke={a.hue}
                  strokeWidth={1.2}
                  strokeOpacity={dim ? 0.08 : 0.5}
                  strokeDasharray={e.style === "dashed" ? "3 4" : "0"}
                  markerEnd={`url(#arr-${a.hue.slice(1)})`}
                  style={{ transition: "stroke-opacity 0.2s" }}
                />
              );
            })}

            {NODES.map((n) => {
              const dim = connectedSet && !connectedSet.has(n.id);
              const isEngine = n.type === "engine";
              const size = isEngine ? (n.size ?? 22) : 8;
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x},${n.y})`}
                  style={{ cursor: "pointer", opacity: dim ? 0.25 : 1, transition: "opacity 0.2s" }}
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                >
                  {isEngine && (
                    <circle r={size + 8} fill="none" stroke={n.hue} strokeOpacity={0.3} strokeDasharray="2 3" />
                  )}
                  <circle
                    r={size / 2}
                    fill={isEngine ? n.hue : "var(--bg-3)"}
                    stroke={n.hue}
                    strokeWidth={isEngine ? 0 : 1.5}
                  />
                  <text
                    x={isEngine ? 0 : size}
                    y={isEngine ? size / 2 + 18 : 4}
                    fill={isEngine ? n.hue : "var(--fg-2)"}
                    fontSize={isEngine ? 12 : 10}
                    fontWeight={isEngine ? 600 : 400}
                    fontFamily="var(--mono)"
                    textAnchor={isEngine ? "middle" : "start"}
                    style={{ pointerEvents: "none" }}
                  >
                    {n.label[lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p
          className="body-s"
          style={{ marginTop: 24, maxWidth: 600 }}
        >
          {lang === "en"
            ? "Solid arrows: direct founding lineage. Dashed: significant influence or alumni-led contribution. Hover any node to isolate its network."
            : "实线箭头：直接创立血脉。虚线：重大影响或校友贡献。悬停任意节点以聚焦其网络。"}
        </p>
      </div>
    </section>
  );
}
