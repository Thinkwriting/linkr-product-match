"use client";

import { Package, ScanSearch, FileCheck } from "lucide-react";
import type { ReactNode } from "react";

const STEPS: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <Package aria-hidden="true" className="h-6 w-6" />,
    title: "告诉我们要卖啥",
    desc: "只需 10 秒钟，把商品链接粘进来。Amazon、Shopee、速卖通、独立站都行，也可以直接传图。",
  },
  {
    icon: <ScanSearch aria-hidden="true" className="h-6 w-6" />,
    title: "坐等出活",
    desc: "系统开始算数据、查竞品、对标博主类型。不是关键词匹配，是真的理解你的产品适合谁来推。",
  },
  {
    icon: <FileCheck aria-hidden="true" className="h-6 w-6" />,
    title: "抄作业就行了",
    desc: "去哪投、投给谁、拍啥内容，全写在报告里了。一键进入 Linkr 联系流程，直接开干。",
  },
];

export function HowItWorks() {
  return (
    <section className="landing-section">
      <div className="landing-container">
        <div className="landing-section-head">
          <p>怎么用</p>
          <h2>三步，从产品到博主名单。</h2>
          <span>不需要你懂博主圈，替你想清楚找谁、怎么投、投什么内容。</span>
        </div>
        <div className="landing-workflow-grid">
          {STEPS.map((s, i) => (
            <article key={s.title} className="landing-workflow-card">
              <span className="landing-workflow-icon">{s.icon}</span>
              <div className="pm-step-number">{`0${i + 1}`}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
