import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

// 「营销方案」Tab 里"项目进展"几张卡共用的外壳 —— 图标 + 标题 + 右上角徽标 + 内容。
// 不带任何解释性副标题：进展数据自解释，标题已足够。
//   · titleSuffix：跟在标题文字紧右侧的行内徽标（如「完成 30%」）。
//   · badge：右上角两端对齐的徽标。
//   · contentClassName：覆盖标题与内容之间的间距，用于高密度数据卡的压缩。
export function CampaignCard({
  icon: Icon,
  title,
  titleSuffix,
  badge,
  contentClassName = "mt-3",
  children,
}: {
  icon: LucideIcon;
  title: string;
  titleSuffix?: ReactNode;
  badge?: ReactNode;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-[#c5c0b1] bg-[#fffefb] p-4">
      <header className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#201515]">
          <Icon className="h-4 w-4 shrink-0 text-[#ff4f00]" aria-hidden />
          {title}
          {titleSuffix ?? null}
        </h3>
        {badge ?? null}
      </header>
      <div className={contentClassName}>{children}</div>
    </section>
  );
}
