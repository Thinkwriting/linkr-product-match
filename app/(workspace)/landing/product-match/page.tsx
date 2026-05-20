"use client";

import Image from "next/image";
import Link from "next/link";

import { ProductHero } from "@/features/product-match/components/product-hero";
import { HowItWorks } from "@/features/product-match/components/how-it-works";
import { AnalysisDemo } from "@/features/product-match/components/analysis-demo";
import { ComparisonSection } from "@/features/product-match/components/comparison-section";
import { PricingSection } from "@/features/product-match/components/pricing-section";
import { ProductMatchCta } from "@/features/product-match/components/product-match-cta";

export default function ProductMatchPage() {
  return (
    <div className="landing-page">
      {/* nav — mirrors main landing */}
      <header className="landing-nav">
        <div className="landing-container landing-nav-inner">
          <Link href="/landing" className="landing-brand">
            <span className="landing-logo">
              <Image
                src="/linkr-logo.png"
                alt="Linkr"
                fill
                sizes="40px"
                className="object-contain"
              />
            </span>
            Linkr
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/workspace"
              className="landing-secondary-btn hidden sm:inline-flex"
            >
              进入工作台
            </Link>
            <Link href="/demo" className="landing-nav-cta">
              安装插件
            </Link>
          </div>
        </div>
      </header>

      <ProductHero />
      <HowItWorks />
      <AnalysisDemo />
      <ComparisonSection />
      <PricingSection />
      <ProductMatchCta />

      {/* footer — mirrors main landing */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <span className="landing-brand-footer">Linkr</span>
          <div className="landing-footer-links">
            <Link href="/landing">首页</Link>
            <Link href="/demo">插件演示</Link>
            <Link href="/workspace">工作台</Link>
            <span>&copy; 2026 Linkr</span>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        /* ===== base landing tokens (inherit from main landing) ===== */
        .landing-page{background:radial-gradient(80% 60% at 10% 5%,#ff4f001f,#0000),radial-gradient(60% 50% at 90% 10%,#36342e1a,#0000),linear-gradient(#fffefb 0%,#fff7f4 44%,#fffefb 100%);color:#201515;overflow-x:clip}
        .landing-container{width:min(1160px,100% - 32px);margin:0 auto}
        .landing-nav{position:sticky;top:0;z-index:40;background:#fffefbb8;backdrop-filter:blur(20px);border-bottom:1px solid #2015150f}
        .landing-nav-inner{display:flex;align-items:center;justify-content:space-between;min-height:74px}
        .landing-brand{display:inline-flex;gap:10px;align-items:center;font-weight:700}
        .landing-logo{position:relative;width:40px;height:40px}
        .landing-nav-cta,.landing-primary-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#ff4f00,#ff4f00);color:#fff;border-radius:14px;padding:12px 18px;font-weight:700;box-shadow:0 14px 30px #ff4f0038;transition:.25s transform,.25s box-shadow}
        .landing-nav-cta:hover,.landing-primary-btn:hover{transform:translateY(-2px);box-shadow:0 18px 38px #ff4f0052}
        .landing-secondary-btn,.landing-cta-link,.landing-price-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#fffefbcc;border:1px solid #2015151f;border-radius:14px;padding:12px 18px}
        .landing-hero{padding:56px 0 92px}
        .landing-eyebrow,.landing-section-head p,.landing-cta-kicker{display:inline-flex;padding:8px 14px;border-radius:999px;border:1px solid #20151514;background:#fffefbb3;font-size:.88rem;font-weight:700;color:#36342e}
        .landing-title{margin:0;line-height:1.08;letter-spacing:-.05em;font-size:clamp(2.6rem,6vw,4.8rem)}
        .landing-subtitle{margin-top:20px;color:#36342e;font-size:1.08rem;line-height:1.85;max-width:650px}
        .landing-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
        .landing-trust-row{display:flex;flex-wrap:wrap;gap:18px;margin-top:22px;color:#36342e}
        .landing-section{padding:88px 0}
        .landing-section-contrast{background:#fffefb73}
        .landing-section-head{max-width:860px;display:grid;gap:12px;margin-bottom:34px}
        .landing-section-head h2,.landing-cta-panel h2{font-size:clamp(2rem,4vw,3rem);line-height:1.2;letter-spacing:-.04em;margin:0}
        .landing-section-head span,.landing-cta-panel span{color:#36342e;line-height:1.9}
        .landing-workflow-grid{display:grid;gap:20px;grid-template-columns:repeat(3,minmax(0,1fr))}
        .landing-workflow-card,.landing-price-card{background:#fffefbb8;backdrop-filter:blur(12px);border:1px solid #20151514;border-radius:24px;padding:22px;transition:.3s transform,.3s box-shadow}
        .landing-workflow-card:hover,.landing-price-card:hover{transform:translateY(-4px);box-shadow:0 24px 48px #2015151a}
        .landing-workflow-icon{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:16px;background:linear-gradient(135deg,#36342e26,#ff4f0014)}
        .landing-compare-table{border:1px solid #20151514;border-radius:28px;overflow:hidden;background:#fffefbc7}
        .landing-compare-row{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1fr) minmax(0,1fr);gap:16px;padding:16px 20px;border-top:1px solid #20151514}
        .landing-compare-row:first-child{border-top:none}
        .landing-compare-head{background:#2015150a;font-weight:700;color:#36342e}
        .landing-compare-cell{border-radius:16px;padding:12px 14px;line-height:1.7}
        .landing-compare-cell.is-highlight{background:#ff4f001a;color:#ff4f00}
        .landing-compare-cell.is-highlight-secondary{background:#36342e1a;color:#36342e}
        .landing-price-card.is-accent{background:linear-gradient(145deg,#fffefbf5,#ff4f0014);border-color:#ff4f0047}
        .landing-price-head{display:flex;justify-content:space-between;gap:14px}
        .landing-price-value{display:flex;align-items:baseline;gap:10px;margin-top:18px}
        .landing-price-value span{font-size:clamp(2.5rem,5vw,3.6rem);font-weight:700;letter-spacing:-.05em}
        .landing-price-list{display:grid;gap:12px;margin:18px 0 0;padding:0;list-style:none}
        .landing-price-list li{display:inline-flex;align-items:flex-start;gap:8px}
        .landing-price-cta{width:100%;margin-top:20px}
        .landing-price-cta.is-accent{background:linear-gradient(135deg,#ff4f00,#ff4f00);color:#fff;border:none;box-shadow:0 10px 28px #ff4f0038}
        .landing-price-badge{border-radius:999px;background:#ff4f001f;padding:8px 12px;color:#ff4f00;font-weight:700}
        .landing-cta-section{padding:0 0 82px}
        .landing-cta-panel{display:flex;justify-content:space-between;align-items:center;gap:24px;background:linear-gradient(135deg,#201515f5,#201515f2);color:#fff;border-radius:32px;padding:38px;position:relative;overflow:hidden}
        .landing-cta-panel:before{content:"";position:absolute;inset:-40%;background:radial-gradient(circle,#ff4f0038 0,#0000 60%);animation:landing-aurora 16s linear infinite}
        .landing-cta-actions{display:flex;flex-wrap:wrap;gap:12px}
        .landing-footer{padding:0 0 30px}
        .landing-footer-inner{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;padding-top:16px;border-top:1px solid #20151514;color:#36342e}
        .landing-footer-links{display:flex;gap:14px;flex-wrap:wrap}

        /* ===== product-match custom styles ===== */

        /* hero grid */
        .pm-hero-grid{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);align-items:center;gap:52px}

        /* input demo card */
        .pm-input-demo{position:relative;min-height:480px}
        .pm-input-card{position:relative;background:#fffefbcc;backdrop-filter:blur(14px);border:1px solid #20151514;border-radius:30px;padding:18px;width:min(100%,480px);margin:24px auto 0;box-shadow:0 24px 70px #2015151f;animation:landing-breathe 6s ease-in-out infinite}
        .pm-input-bar{display:flex;gap:8px;padding:4px 4px 12px}
        .pm-input-bar span{width:10px;height:10px;border-radius:999px;background:#2015152e}
        .pm-input-body{border:1px solid #20151514;border-radius:20px;overflow:hidden;background:#fff;padding:20px}
        .pm-input-label{margin:0 0 12px;font-weight:700;font-size:.95rem}
        .pm-input-field{display:flex;align-items:center;gap:8px;border:1px solid #20151514;border-radius:14px;padding:12px 14px;background:#fffefb}
        .pm-input-icon{font-size:1.1rem}
        .pm-input-placeholder{color:#939084;font-size:.88rem}
        .pm-input-or{text-align:center;color:#939084;font-size:.82rem;margin:14px 0}
        .pm-input-drop{display:flex;align-items:center;justify-content:center;gap:8px;border:2px dashed #c5c0b1;border-radius:14px;padding:20px;color:#939084;font-size:.88rem}
        .pm-input-drop-icon{font-size:1.2rem}
        .pm-input-supported{text-align:center;color:#939084;font-size:.78rem;margin-top:14px}

        /* floating cards on hero */
        .pm-float-card{position:absolute;max-width:220px;background:#fffefbd4;backdrop-filter:blur(16px);border:1px solid #20151514;border-radius:20px;padding:14px 16px;box-shadow:0 22px 38px #2015151a}
        .pm-float-card-top{top:8px;right:0;animation:landing-float 6.2s ease-in-out infinite}
        .pm-float-card-bottom{bottom:24px;left:0;animation:landing-float 7.1s ease-in-out .45s infinite}
        .pm-float-kicker{margin:0 0 6px;font-size:.78rem;color:#939084}
        .pm-float-card strong{display:block;font-size:.88rem;line-height:1.5}

        /* step number */
        .pm-step-number{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:10px;background:#ff4f001a;color:#ff4f00;font-weight:700;font-size:.82rem;margin:10px 0 6px}

        /* ===== analysis demo ===== */
        .pm-demo-tabs{display:flex;gap:8px;margin-bottom:24px}
        .pm-demo-tab{padding:10px 20px;border-radius:999px;border:1px solid #20151514;background:#fffefbcc;font-weight:600;font-size:.88rem;color:#36342e;cursor:pointer;transition:.2s all}
        .pm-demo-tab:hover{background:#eceae3}
        .pm-demo-tab-active{background:#201515;color:#fff;border-color:#201515}
        .pm-demo-grid{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.3fr);gap:24px;align-items:start}
        .pm-demo-input,.pm-demo-output{background:#fffefbb8;backdrop-filter:blur(12px);border:1px solid #20151514;border-radius:24px;padding:22px}
        .pm-demo-input-header{display:flex;gap:8px;margin-bottom:16px}
        .pm-demo-badge{display:inline-flex;padding:6px 12px;border-radius:999px;font-size:.78rem;font-weight:700;background:#2015150a;color:#36342e}
        .pm-demo-badge-ai{background:#ff4f001a;color:#ff4f00}
        .pm-demo-badge-accent{background:linear-gradient(135deg,#ff4f00,#ff4f00);color:#fff}
        .pm-demo-product{display:flex;gap:16px;align-items:center;margin-bottom:16px}
        .pm-demo-product-img{width:72px;height:72px;border-radius:16px;background:linear-gradient(135deg,#36342e0f,#ff4f0014);display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .pm-demo-product-emoji{font-size:2rem}
        .pm-demo-product-info h4{margin:0;font-size:.95rem;line-height:1.4}
        .pm-demo-product-price{margin:4px 0 0;font-size:1.2rem;font-weight:700;color:#ff4f00}
        .pm-demo-product-source{margin:2px 0 0;font-size:.78rem;color:#939084}
        .pm-demo-tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
        .pm-demo-tags span{display:inline-flex;padding:5px 10px;border-radius:999px;background:#eceae3;font-size:.78rem;font-weight:600;color:#36342e}
        .pm-demo-ai-note{background:#ff4f000a;border:1px solid #ff4f001a;border-radius:14px;padding:14px;font-size:.85rem;line-height:1.7;color:#36342e}

        /* blogger cards */
        .pm-demo-section-label{font-size:.78rem;font-weight:700;color:#939084;text-transform:uppercase;letter-spacing:.05em;margin:18px 0 10px}
        .pm-demo-blogger-list{display:grid;gap:10px}
        .pm-demo-blogger-card{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid #20151514;border-radius:16px;background:#fffefb;transition:.2s transform}
        .pm-demo-blogger-card:hover{transform:translateX(4px)}
        .pm-demo-blogger-icon{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:#36342e0a;color:#36342e;flex-shrink:0;margin-top:2px}
        .pm-demo-blogger-card strong{display:block;font-size:.9rem}
        .pm-demo-blogger-fans{display:inline-block;font-size:.78rem;color:#ff4f00;font-weight:600;margin-top:2px}
        .pm-demo-blogger-reason{margin:4px 0 0;font-size:.8rem;color:#939084;line-height:1.5}

        /* content tags */
        .pm-demo-content-tags{display:flex;flex-wrap:wrap;gap:8px}
        .pm-demo-content-tag{display:inline-flex;padding:8px 14px;border-radius:14px;background:#fffefb;border:1px solid #20151514;font-size:.85rem;font-weight:600;transition:.2s transform}
        .pm-demo-content-tag:hover{transform:translateY(-2px)}

        /* platforms */
        .pm-demo-platforms{display:flex;gap:10px;flex-wrap:wrap}
        .pm-demo-platform-item{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:14px;border:1px solid #20151514;background:#fffefb;font-weight:600;font-size:.88rem}
        .pm-demo-platform-tiktok{border-color:#20151540;background:#201515;color:#fff}
        .pm-demo-platform-tiktok span{color:#fff}
        .pm-demo-platform-ig{border-color:#E1306C30;background:#E1306C0a}
        .pm-demo-platform-yt{border-color:#FF000030;background:#FF00000a}
        .pm-demo-platform-badge{font-size:.72rem;padding:3px 8px;border-radius:999px;background:#ff4f00;color:#fff;font-weight:700}

        /* projection stats */
        .pm-demo-projection{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:20px;padding-top:18px;border-top:1px solid #20151514}
        .pm-demo-projection-item{text-align:center}
        .pm-demo-projection-value{display:block;font-size:1.3rem;font-weight:700;color:#201515;letter-spacing:-.03em}
        .pm-demo-projection-label{display:block;font-size:.75rem;color:#939084;margin-top:4px}

        /* demo arrow */
        .pm-demo-arrow{display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:60px}
        .pm-demo-arrow-line{width:2px;height:40px;background:linear-gradient(180deg,#c5c0b1,#ff4f00)}
        .pm-demo-arrow-label{font-size:1.2rem;font-weight:700;color:#ff4f00}

        /* pricing grid override for 2-col */
        .pm-pricing-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
        .pm-pricing-note{text-align:center;color:#939084;font-size:.88rem;margin-top:24px;line-height:1.7}

        /* ===== keyframes ===== */
        @keyframes landing-float{0%,to{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes landing-breathe{0%,to{transform:scale(1)}50%{transform:scale(1.015)}}
        @keyframes landing-aurora{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}

        /* ===== responsive ===== */
        @media(max-width:920px){
          .pm-hero-grid,
          .pm-demo-grid,
          .pm-pricing-grid,
          .landing-workflow-grid,
          .landing-compare-row,
          .landing-cta-panel{grid-template-columns:1fr;display:grid}
          .pm-input-demo{min-height:0;padding-top:14px}
          .pm-float-card{position:static;max-width:none;margin-bottom:14px;animation:none}
          .pm-input-card{margin-top:0;animation:none}
          .pm-demo-arrow{flex-direction:row;padding-top:0;padding:12px 0}
          .pm-demo-arrow-line{width:40px;height:2px;background:linear-gradient(90deg,#c5c0b1,#ff4f00)}
          .pm-demo-arrow-label{writing-mode:horizontal-tb}
          .pm-demo-projection{grid-template-columns:1fr;gap:16px}
          .landing-container{width:min(100% - 24px,1160px)}
        }
        @media(prefers-reduced-motion:reduce){
          *,*::before,*::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;scroll-behavior:auto !important}
        }
      `}</style>
    </div>
  );
}
