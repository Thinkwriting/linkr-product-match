import { ArrowDownRight, ArrowUpRight, Minus, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { ProjectSummary } from "@/features/outreach/lib/project-summary";
import { CampaignCard } from "@/features/project/components/campaign/campaign-card";

// 投放质量小结 —— 在"产出有多少"之后回答"产出有多好"：平均互动率、
// 建联转化率，以及近 7 天投放表现的趋势分布。
// 高密度排版：核心数字适度放大（text-2xl + leading-none，semibold 不过粗）；
// 趋势 Tag 不再另起一行，而是缩微后并入标题行右侧，腾空底部、收紧整卡高度。
export function CampaignPlacementQuality({ summary }: { summary: ProjectSummary }) {
  const erLabel = `${summary.placementAvgEr.toFixed(1).replace(/\.0$/, "")}%`;
  const collabRate =
    summary.outreachSent > 0
      ? Math.round((summary.outreachSuccess / summary.outreachSent) * 100)
      : 0;
  const trendTotal =
    summary.placementGrowthCount + summary.placementStableCount + summary.placementDeclineCount;

  // 趋势 Tag 组 —— 缩微版，并入标题行右侧。
  const trendBadge =
    trendTotal > 0 ? (
      <div className="flex shrink-0 items-center gap-2">
        <TrendTag
          tone="growth"
          icon={ArrowUpRight}
          label="增长"
          count={summary.placementGrowthCount}
        />
        <TrendTag tone="stable" icon={Minus} label="稳定" count={summary.placementStableCount} />
        <TrendTag
          tone="decline"
          icon={ArrowDownRight}
          label="下降"
          count={summary.placementDeclineCount}
        />
      </div>
    ) : null;

  return (
    <CampaignCard icon={Sparkles} title="投放质量小结" badge={trendBadge} contentClassName="mt-3">
      <div className="grid grid-cols-2 gap-3">
        <Metric label="平均互动率" value={erLabel} meta={`共 ${summary.placementCount} 条投放`} />
        <Metric
          label="合作率"
          value={`${collabRate}%`}
          meta={`${summary.outreachSuccess} 进入合作 / ${summary.outreachSent} 已建联`}
          accent
        />
      </div>
    </CampaignCard>
  );
}

// 核心指标：三行间距压到 gap-1，核心数字 text-2xl + leading-none 消除行高留白，
// 字重用 semibold 不过粗。
function Metric({
  label,
  value,
  meta,
  accent = false,
}: {
  label: string;
  value: string;
  meta: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-[#fffdf9] px-3 py-2.5">
      <p className="text-xs text-[#939084]">{label}</p>
      <p
        className={`text-2xl leading-none font-semibold tabular-nums ${
          accent ? "text-[#2EA343]" : "text-[#201515]"
        }`}
      >
        {value}
      </p>
      <p className="text-[11px] text-[#b5b2aa]">{meta}</p>
    </div>
  );
}

// 趋势 Tag —— 浅底彩字的缩微药丸。配色走 DESIGN.md 暖色系：增长用克制的绿，
// 稳定用沙灰，下降用品牌橙的浅调，不引入冷红。
type TrendTone = "growth" | "stable" | "decline";

const TREND_TONE: Record<TrendTone, string> = {
  growth: "bg-[#eef7ef] text-[#2EA343]",
  stable: "bg-[#f1efe9] text-[#54514a]",
  decline: "bg-[#fdeee6] text-[#c2510a]",
};

function TrendTag({
  tone,
  icon: Icon,
  label,
  count,
}: {
  tone: TrendTone;
  icon: LucideIcon;
  label: string;
  count: number;
}) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium ${TREND_TONE[tone]}`}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {label}
      <span className="tabular-nums">{count}</span>
    </span>
  );
}
