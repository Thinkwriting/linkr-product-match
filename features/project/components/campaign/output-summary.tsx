import { ChevronRight, Target } from "lucide-react";

import {
  deriveBudgetUsage,
  fmtViews,
  type ProjectSummary,
} from "@/features/outreach/lib/project-summary";
import { CampaignCard } from "@/features/project/components/campaign/campaign-card";

// 产出概况 —— 把「业务转化漏斗」与「最终财务成本」在视觉上解耦：
//   · 左侧：已建联 → 进入合作 → 已投放，紧凑靠左、中间用浅灰箭头串成流动漏斗。
//   · 右侧：总花费，用一条极浅竖线与左侧分隔，强调它是「最终结果」。
// 高密度排版：核心数字适度放大（text-2xl + leading-none 消除行高留白），
// 字重用 semibold 不过粗，单组数据 gap 压到极致，整卡纵向高度收紧。
export function CampaignOutputSummary({
  summary,
  budgetAmount,
  outreachTarget,
}: {
  summary: ProjectSummary;
  budgetAmount: string;
  outreachTarget: number | null;
}) {
  const denominator = outreachTarget && outreachTarget > 0 ? outreachTarget : summary.outreachTotal;
  const donePct =
    denominator > 0 ? Math.min(999, Math.round((summary.outreachSent / denominator) * 100)) : 0;

  const successRate =
    summary.outreachSent > 0
      ? Math.round((summary.outreachSuccess / summary.outreachSent) * 100)
      : 0;

  const budget = deriveBudgetUsage(budgetAmount, summary.placementSpendUsd);

  // 「完成 30%」行内徽标 —— 极淡灰底 + 次级文字，跟在标题右侧。
  const titleBadge = (
    <span className="inline-flex shrink-0 items-center rounded-full bg-[#f1efe9] px-2 py-0.5 text-[10.5px] font-medium text-[#939084]">
      完成 {donePct}%
    </span>
  );

  return (
    <CampaignCard icon={Target} title="产出概况" titleSuffix={titleBadge} contentClassName="mt-3">
      <div className="flex items-center justify-between gap-4">
        {/* 左侧：转化漏斗 —— 三个指标紧凑靠左，中间浅灰箭头串成 9 → 5 → 6 的流动感。 */}
        <div className="flex items-center gap-6">
          <FunnelStat
            label="已建联"
            value={String(summary.outreachSent)}
            meta={`总名单 ${summary.outreachTotal}`}
          />
          <FunnelArrow />
          <FunnelStat
            label="进入合作"
            value={String(summary.outreachSuccess)}
            meta={`成功率 ${successRate}%`}
          />
          <FunnelArrow />
          <FunnelStat
            label="已投放"
            value={String(summary.placementCount)}
            meta={`曝光 ${fmtViews(summary.placementExposureViews)}`}
          />
        </div>

        {/* 右侧：财务成本 —— 极浅竖线分隔，主数字与左侧漏斗数字同字号、垂直居中对齐。 */}
        <div className="shrink-0 self-stretch border-l border-[#eceae3] pl-4">
          <div className="flex h-full flex-col justify-center gap-0.5">
            <p className="text-xs text-[#939084]">总花费</p>
            <p className="text-2xl leading-none font-semibold text-[#201515] tabular-nums">
              ${Math.round(summary.placementSpendUsd).toLocaleString()}
            </p>
            <p className="text-[11px] text-[#b5b2aa]">
              {budget.valid ? `预算占用 ${budget.ratioPct}%` : "未设置预算"}
            </p>
          </div>
        </div>
      </div>
    </CampaignCard>
  );
}

// 漏斗里的单个指标：三行垂直间距压到 gap-0.5，核心数字 text-2xl + leading-none。
function FunnelStat({ label, value, meta }: { label: string; value: string; meta: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <p className="text-xs text-[#939084]">{label}</p>
      <p className="text-2xl leading-none font-semibold text-[#201515] tabular-nums">{value}</p>
      <p className="text-[11px] text-[#b5b2aa]">{meta}</p>
    </div>
  );
}

// 漏斗指标之间的浅灰箭头 —— 小巧、垂直居中对齐数字中心。
function FunnelArrow() {
  return <ChevronRight className="h-4 w-4 shrink-0 self-center text-[#d8d3c4]" aria-hidden />;
}
