"use client";

import Link from "next/link";
import { Check } from "lucide-react";

export function PricingSection() {
  return (
    <section className="landing-section landing-section-contrast">
      <div className="landing-container">
        <div className="landing-section-head">
          <p>价格</p>
          <h2>把钱花在刀刃上，从这开始。</h2>
          <span>一次分析的价格，比找错一个博主的损失低 100 倍。</span>
        </div>

        <div className="pm-pricing-grid">
          {/* free tier */}
          <article className="landing-price-card">
            <div className="landing-price-head">
              <div>
                <p>免费体验</p>
                <strong>看看 AI 分析到底靠不靠谱。</strong>
              </div>
            </div>
            <div className="landing-price-value">
              <span>¥0</span>
              <small>/ 首次</small>
            </div>
            <ul className="landing-price-list">
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                1 次产品分析
              </li>
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                基础报告（博主类型 + 内容方向）
              </li>
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                平台推荐
              </li>
            </ul>
            <Link href="/workspace" className="landing-price-cta">
              免费试一次
            </Link>
            <p style={{ textAlign: "center", fontSize: "0.78rem", color: "#939084", marginTop: "8px" }}>
              本周还可生成 37 份免费分析
            </p>
          </article>

          {/* pro tier */}
          <article className="landing-price-card is-accent">
            <div className="landing-price-head">
              <div>
                <p>专业版</p>
                <strong>完整弹药包，拿走就能执行。</strong>
              </div>
              <span className="landing-price-badge">推荐</span>
            </div>
            <div className="landing-price-value">
              <span>¥199</span>
              <small>/ 次</small>
            </div>
            <ul className="landing-price-list">
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                完整分析报告
              </li>
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                500 个匹配博主名单
              </li>
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                博主邮箱直接导出
              </li>
              <li>
                <Check aria-hidden="true" className="h-4 w-4" />
                内容方向 + 参考案例
              </li>
            </ul>
            <Link href="/workspace" className="landing-price-cta is-accent">
              获取完整弹药包
            </Link>
          </article>
        </div>

        <p className="pm-pricing-note">
          已有 Linkr 畅享版（¥199/月）用户，每月赠送 20 次产品分析。
        </p>
      </div>
    </section>
  );
}
