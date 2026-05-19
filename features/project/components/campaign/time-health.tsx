import { CalendarRange } from "lucide-react";

import type { ProjectTimeHealth } from "@/features/outreach/lib/project-summary";
import { CampaignCard } from "@/features/project/components/campaign/campaign-card";
import { cn } from "@/lib/utils";

// 时间健康度 —— 项目在时间轴上的位置，以及"建联节奏 vs 时间节奏"的快慢对比。
// 这是进展叙事的第一段：先回答"我们走到哪一步、是快是慢"。
const PACE_STYLE: Record<ProjectTimeHealth["pace"], string> = {
  ahead: "border-[#bfe3c6] bg-[#eef7ef] text-[#2EA343]",
  ontrack: "border-[#c5c0b1] bg-[#f1efe8] text-[#36342e]",
  behind: "border-[#f3d9b0] bg-[#fdf3e3] text-[#B7791F]",
  unknown: "border-[#c5c0b1] bg-[#f1efe8] text-[#939084]",
};

export function CampaignTimeHealth({ health }: { health: ProjectTimeHealth }) {
  const paceBadge = (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
        PACE_STYLE[health.pace],
      )}
    >
      {health.paceLabel}
    </span>
  );

  return (
    <CampaignCard icon={CalendarRange} title="时间健康度" badge={paceBadge}>
      <p className="text-xs text-[#939084]">
        {health.hasRange
          ? `已进行 ${health.elapsedDays} / ${health.totalDays} 天 · 剩余 ${health.remainDays} 天`
          : "未设置项目时间范围"}
      </p>
      <div className="mt-3.5">
        {health.hasRange ? (
          <BulletHealthBar timePct={health.timeRatioPct} outreachPct={health.outreachRatioPct} />
        ) : (
          <SingleHealthBar label="建联进度" pct={health.outreachRatioPct} />
        )}
      </div>
    </CampaignCard>
  );
}

const clampPct = (pct: number): number => Math.max(0, Math.min(100, pct));

// 单轨对比进度条（子弹图）—— 把「时间进度 / 建联进度」叠进同一根轨道：
//   · 底层：时间进度，斜纹低饱和沙色，代表「时间已经流逝到这里」。
//   · 表层：建联进度，品牌橙实心色条，覆盖在底层之上。
//   · Marker：时间进度终点处一条深色细竖线，标出「当前时间线」。
// 两者落差天然形成视觉 Gap，比两根平行条更直观。下方走极简图例，不再用左侧标签。
function BulletHealthBar({ timePct, outreachPct }: { timePct: number; outreachPct: number }) {
  const time = clampPct(timePct);
  const outreach = clampPct(outreachPct);

  return (
    <div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[#eceae3]">
        {/* 底层：时间进度 —— 斜纹沙色，低饱和，传达「已流逝」而非「已完成」。 */}
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${time}%`,
            backgroundColor: "#ddd7c6",
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.5) 0, rgba(255,255,255,0.5) 2px, transparent 2px, transparent 5px)",
          }}
        />
        {/* 表层：建联进度 —— 品牌橙实心，压在底层之上。 */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-[#ff4f00]"
          style={{ width: `${outreach}%` }}
        />
        {/* Marker：时间进度终点的当前时间线。 */}
        <span
          aria-hidden
          className="absolute inset-y-[-2px] w-[2px] -translate-x-1/2 rounded-full bg-[#201515]"
          style={{ left: `${time}%` }}
        />
      </div>

      {/* 极简图例：实心圆点标建联进度，纹理小方块标时间进度。 */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
        <LegendItem
          marker={<span className="h-2 w-2 rounded-full bg-[#ff4f00]" />}
          label="建联进度"
          value={`${outreachPct}%`}
        />
        <LegendItem
          marker={
            <span
              className="h-2 w-2 rounded-[2px]"
              style={{
                backgroundColor: "#ddd7c6",
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(255,255,255,0.6) 0, rgba(255,255,255,0.6) 1.5px, transparent 1.5px, transparent 3.5px)",
              }}
            />
          }
          label="时间进度"
          value={`${timePct}%`}
        />
      </div>
    </div>
  );
}

function LegendItem({
  marker,
  label,
  value,
}: {
  marker: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden className="inline-flex shrink-0">
        {marker}
      </span>
      <span className="text-[#939084]">{label}</span>
      <span className="font-semibold text-[#201515] tabular-nums">{value}</span>
    </span>
  );
}

// 无时间范围时的兜底：只有建联进度，退回单根普通进度条。
function SingleHealthBar({ label, pct }: { label: string; pct: number }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-xs">
        <span className="text-[#939084]">{label}</span>
        <span className="font-semibold text-[#201515] tabular-nums">{pct}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eceae3]">
        <div className="h-full rounded-full bg-[#ff4f00]" style={{ width: `${clampPct(pct)}%` }} />
      </div>
    </div>
  );
}
