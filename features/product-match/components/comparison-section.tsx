"use client";

import { Check, X } from "lucide-react";

const ROWS = [
  [
    "选人方式",
    "跟着感觉走，看谁顺眼投谁",
    "基于历史带货表现，投给对的人",
  ],
  [
    "内容策划",
    "把卖点全塞进去，博主播得尴尬",
    "针对性脚本方向，用户更爱看",
  ],
  [
    "决策时间",
    "翻表格、查资料，熬到半夜三更",
    "泡杯咖啡的工夫，方案已经齐了",
  ],
  [
    "预算消耗",
    "就像打水漂，能不能响全靠命",
    "每一分钱都投在被验证过的路径上",
  ],
];

export function ComparisonSection() {
  return (
    <section className="landing-section">
      <div className="landing-container landing-compare-shell">
        <div className="landing-section-head">
          <p>做个对比</p>
          <h2>靠直觉，还是靠数据？</h2>
        </div>
        <div className="landing-compare-table">
          <div className="landing-compare-row landing-compare-head">
            <div>对比项</div>
            <div>✕ 没有产品分析</div>
            <div>✓ 用了 AI 分析</div>
          </div>
          {ROWS.map((row) => (
            <div key={row[0]} className="landing-compare-row">
              <div className="landing-compare-label">{row[0]}</div>
              <div className="landing-compare-cell is-highlight">
                <X aria-hidden="true" className="mr-2 inline h-3.5 w-3.5" />
                {row[1]}
              </div>
              <div className="landing-compare-cell is-highlight-secondary">
                <Check aria-hidden="true" className="mr-2 inline h-3.5 w-3.5" />
                {row[2]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
