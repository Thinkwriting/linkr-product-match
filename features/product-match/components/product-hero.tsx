"use client";

import Link from "next/link";
import { ArrowRight, Link2, ImagePlus } from "lucide-react";

/* ---------- mock input card ---------- */
function ProductInputDemo() {
  return (
    <div className="pm-input-demo">
      <div className="pm-input-card">
        <div className="pm-input-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="pm-input-body">
          <p className="pm-input-label">粘贴你的商品链接</p>
          <div className="pm-input-field">
            <Link2 aria-hidden="true" className="h-4 w-4" style={{ color: "#939084", flexShrink: 0 }} />
            <span className="pm-input-placeholder">
              https://amazon.com/dp/B09XXXXXX...
            </span>
          </div>
          <div className="pm-input-or">或者拖入商品图片</div>
          <div className="pm-input-drop">
            <ImagePlus aria-hidden="true" className="h-5 w-5" style={{ color: "#939084" }} />
            <span>点击上传 / 拖放图片</span>
          </div>
          <div className="pm-input-supported">
            支持 Amazon / Shopee / 速卖通 / 独立站
          </div>
        </div>
      </div>

      {/* floating hint cards */}
      <div className="pm-float-card pm-float-card-top">
        <p className="pm-float-kicker">分析结果</p>
        <strong>手机配件 · $15-25 · 冲动消费品</strong>
      </div>
      <div className="pm-float-card pm-float-card-bottom">
        <p className="pm-float-kicker">匹配完成</p>
        <strong>3 类博主 · 首选 TikTok · 预算 $3-5K</strong>
      </div>
    </div>
  );
}

/* ---------- trust bar ---------- */
const TRUST_POINTS = [
  "已分析 12,486 个跨境商品",
  "覆盖 TikTok / IG / YouTube 全球博主库",
  "3 分钟出方案",
];

/* ---------- hero ---------- */
export function ProductHero() {
  return (
    <section className="landing-hero">
      <div className="landing-container pm-hero-grid">
        <div className="landing-hero-copy">
          <p className="landing-eyebrow">产品智能匹配</p>
          <h1 className="landing-title">
            有货有预算，
            <br />
            就是不知道找谁带？
          </h1>
          <p className="landing-subtitle">
            别再拍脑袋选博主了。丢入商品链接，3 分钟内，AI
            替你定好平台、博主类型和内容方向。
          </p>
          <div className="landing-actions">
            <Link href="/workspace" className="landing-primary-btn">
              免费分析我的产品
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/landing" className="landing-secondary-btn">
              了解 Linkr
            </Link>
          </div>
          <div className="landing-trust-row">
            {TRUST_POINTS.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        <ProductInputDemo />
      </div>
    </section>
  );
}
