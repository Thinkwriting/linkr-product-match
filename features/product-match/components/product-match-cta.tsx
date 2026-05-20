"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ProductMatchCta() {
  return (
    <section className="landing-cta-section">
      <div className="landing-container">
        <div className="landing-cta-panel">
          <div className="relative z-10">
            <p className="landing-cta-kicker">最后一件事</p>
            <h2>别再拿辛苦钱去试错了。</h2>
            <span>
              今晚就把你的商品交给 AI，明天一早，带着最稳的营销方案去执行。
            </span>
          </div>
          <div className="landing-cta-actions relative z-10">
            <Link href="/workspace" className="landing-primary-btn">
              免费分析我的产品
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/landing" className="landing-cta-link">
              回到首页
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
