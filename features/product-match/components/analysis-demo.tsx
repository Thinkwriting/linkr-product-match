"use client";

import { useState } from "react";
import { Smartphone, Camera, ShoppingCart, Dumbbell, Droplets, Home, Cpu, Briefcase, Sparkles, Zap } from "lucide-react";
import { DEMO_CASES } from "../data/demo-cases";
import type { DemoCase } from "../data/demo-cases";
import type { ReactNode } from "react";

const ICON_MAP: Record<string, ReactNode> = {
  skincare: <Sparkles aria-hidden="true" className="h-8 w-8" style={{ color: "#36342e" }} />,
  home: <Droplets aria-hidden="true" className="h-8 w-8" style={{ color: "#36342e" }} />,
  tech: <Zap aria-hidden="true" className="h-8 w-8" style={{ color: "#36342e" }} />,
};

const BLOGGER_ICONS: ReactNode[] = [
  <Camera key="cam" aria-hidden="true" className="h-5 w-5" />,
  <ShoppingCart key="cart" aria-hidden="true" className="h-5 w-5" />,
  <Dumbbell key="db" aria-hidden="true" className="h-5 w-5" />,
];

function InputCard({ c }: { c: DemoCase }) {
  return (
    <div className="pm-demo-input">
      <div className="pm-demo-input-header">
        <span className="pm-demo-badge">输入</span>
        <span className="pm-demo-badge" style={{ background: "#36342e14", color: "#36342e" }}>已解析</span>
      </div>
      <div className="pm-demo-product">
        <div className="pm-demo-product-img">{ICON_MAP[c.id]}</div>
        <div className="pm-demo-product-info">
          <h4>{c.product.name}</h4>
          <p className="pm-demo-product-price">{c.product.price}</p>
          <p className="pm-demo-product-source">{c.product.platform} · {c.product.category}</p>
        </div>
      </div>
      <div className="pm-demo-ai-note">{c.product.insight}</div>
    </div>
  );
}

function OutputCard({ c }: { c: DemoCase }) {
  return (
    <div className="pm-demo-output">
      <div className="pm-demo-input-header">
        <span className="pm-demo-badge pm-demo-badge-accent">分析结果</span>
      </div>

      <div className="pm-demo-section-label">推荐博主类型</div>
      <div className="pm-demo-blogger-list">
        {c.bloggerTypes.map((b, i) => (
          <div key={b.title} className="pm-demo-blogger-card">
            <span className="pm-demo-blogger-icon">{BLOGGER_ICONS[i % BLOGGER_ICONS.length]}</span>
            <div>
              <strong>{b.title}</strong>
              <span className="pm-demo-blogger-fans">{b.fans}</span>
              <p className="pm-demo-blogger-reason">{b.reason}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pm-demo-section-label">推荐内容方向</div>
      <div className="pm-demo-content-tags">
        {c.contentDirections.map((d) => (
          <span key={d} className="pm-demo-content-tag">{d}</span>
        ))}
      </div>

      <div className="pm-demo-section-label">推荐平台</div>
      <div className="pm-demo-platforms">
        {c.platforms.map((p) => (
          <div
            key={p.name}
            className={`pm-demo-platform-item ${p.name === "TikTok" ? "pm-demo-platform-tiktok" : p.name.includes("Instagram") ? "pm-demo-platform-ig" : "pm-demo-platform-yt"}`}
          >
            <span>{p.name}</span>
            {p.primary && <span className="pm-demo-platform-badge">首选</span>}
          </div>
        ))}
      </div>

      <div className="pm-demo-projection">
        <div className="pm-demo-projection-item">
          <span className="pm-demo-projection-value">{c.projections.views}</span>
          <span className="pm-demo-projection-label">预计播放量</span>
        </div>
        <div className="pm-demo-projection-item">
          <span className="pm-demo-projection-value">{c.projections.engagement}</span>
          <span className="pm-demo-projection-label">预估互动</span>
        </div>
        <div className="pm-demo-projection-item">
          <span className="pm-demo-projection-value">{c.projections.budget}</span>
          <span className="pm-demo-projection-label">建议首轮预算</span>
        </div>
      </div>
    </div>
  );
}

export function AnalysisDemo() {
  const [active, setActive] = useState(0);
  const c = DEMO_CASES[active];

  return (
    <section className="landing-section landing-section-contrast">
      <div className="landing-container">
        <div className="landing-section-head">
          <p>看个例子</p>
          <h2>丢一个产品进来，3 分钟后你拿到这些。</h2>
          <span>点击切换不同品类，看看分析结果长什么样。</span>
        </div>

        <div className="pm-demo-tabs">
          {DEMO_CASES.map((cs, i) => (
            <button
              key={cs.id}
              type="button"
              className={`pm-demo-tab ${i === active ? "pm-demo-tab-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {cs.label}
            </button>
          ))}
        </div>

        <div className="pm-demo-grid">
          <InputCard c={c} />
          <div className="pm-demo-arrow">
            <div className="pm-demo-arrow-line" />
            <span className="pm-demo-arrow-label">→</span>
            <div className="pm-demo-arrow-line" />
          </div>
          <OutputCard c={c} />
        </div>
      </div>
    </section>
  );
}
