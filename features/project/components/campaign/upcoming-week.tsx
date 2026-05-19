import { AlarmClock, ArrowRight, CalendarDays } from "lucide-react";

import {
  formatUpcomingDay,
  type ProjectUpcoming,
  type UpcomingItem,
} from "@/features/outreach/lib/project-summary";
import { CampaignCard } from "@/features/project/components/campaign/campaign-card";

// 即将发生（本周）—— 进展叙事的收尾："接下来一周要做什么"。
// 三类来源：达人发布档期 / 跟进提醒 / 日历事件，按日期升序。
// 每行做成可 Hover 的整行容器，左侧用日历方块 / 博主头像占位强化「日程感」，
// 右侧时间标签后预留一个 hover 才显现的箭头，暗示可点击进入详情。
export function CampaignUpcomingWeek({ upcoming }: { upcoming: ProjectUpcoming }) {
  const badge = (
    <span className="shrink-0 text-[11px] text-[#939084] tabular-nums">
      发布 {upcoming.publishCount} · 跟进 {upcoming.followupCount} · 其他 {upcoming.eventCount}
    </span>
  );

  return (
    <CampaignCard icon={AlarmClock} title="即将发生（本周）" badge={badge}>
      {upcoming.items.length === 0 ? (
        <p className="text-xs text-[#b5b2aa]">本周暂无安排</p>
      ) : (
        <ul className="-mx-1.5 space-y-0.5">
          {upcoming.items.map((item, index) => (
            <UpcomingRow key={`${item.date}-${index}`} item={item} />
          ))}
        </ul>
      )}
    </CampaignCard>
  );
}

function UpcomingRow({ item }: { item: UpcomingItem }) {
  return (
    <li className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-[#f7f5ef]">
      <UpcomingLeading item={item} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium text-[#201515]">{item.label}</p>
        {item.subLabel ? (
          <p className="truncate text-[11px] text-[#939084]">{item.subLabel}</p>
        ) : null}
      </div>
      <span className="shrink-0 text-[11px] text-[#939084] tabular-nums">
        {formatUpcomingDay(item.daysUntil)}
      </span>
      {/* 动作反馈：默认透明，hover 整行时箭头淡入并轻微右移，暗示可点击。 */}
      <ArrowRight
        className="h-3.5 w-3.5 shrink-0 text-[#b5b2aa] opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
        aria-hidden
      />
    </li>
  );
}

// 左侧引导视觉 —— 发布事件（博主）用头像占位（圆形 + 姓名首字母），
// 日程事件（复盘 / 跟进）用日历方块（圆角方形 + 日期数字）。
function UpcomingLeading({ item }: { item: UpcomingItem }) {
  if (item.kind === "publish") {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eceae3] text-[12px] font-semibold text-[#54514a]">
        {getInitial(item.label)}
      </span>
    );
  }
  return (
    <span className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-md bg-[#f1efe9] leading-none text-[#54514a]">
      {getDayOfMonth(item.date) ?? <CalendarDays className="h-3.5 w-3.5" aria-hidden />}
    </span>
  );
}

// 取标签首字符作为头像占位字母（兼容中英文）。
function getInitial(label: string): string {
  const trimmed = label.trim();
  return trimmed ? trimmed.slice(0, 1).toUpperCase() : "?";
}

// 从 ISO 日期串里取「日」数字；解析失败返回 null，由日历 Icon 兜底。
function getDayOfMonth(date: string): React.ReactNode {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  return <span className="text-[14px] font-semibold tabular-nums">{parsed.getDate()}</span>;
}
