"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import type { CurrentDetailTab } from "@/features/plugin/types";

const TABS = [
  { key: "pricing", label: "内容数据", icon: BarChart3 },
  { key: "audience", label: "受众分析", icon: Users },
] as const satisfies ReadonlyArray<{
  key: CurrentDetailTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}>;

// 「内容数据 / 受众分析」顶栏：轻量分段控件 —— 极浅的暖灰轨道（与面板背景几乎融合），
// 内嵌一块奶白滑块随激活 tab 平滑滑动（位移 + 宽度同时过渡）。
// 降低厚重感、收紧高度，让 Tab 退到信息层级的次位，把焦点留给下方数据。
export function CurrentTabBar({
  value,
  onChange,
}: {
  value: CurrentDetailTab;
  onChange: (next: CurrentDetailTab) => void;
}) {
  const tabRefs = useRef<Partial<Record<CurrentDetailTab, HTMLButtonElement | null>>>({});
  const [thumb, setThumb] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useEffect(() => {
    const measure = () => {
      const el = tabRefs.current[value];
      if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value]);

  return (
    <div
      className="relative z-0 inline-flex items-center rounded-[7px] bg-[#f1efe9] p-[3px]"
      role="tablist"
    >
      {/* 滑块：奶白方块，长度与位移随激活 tab 平滑过渡。 */}
      <span
        aria-hidden
        className="absolute inset-y-[3px] left-0 rounded-[5px] bg-[#fffefb] shadow-[0_1px_2px_rgba(20,20,19,0.07),0_0_0_1px_rgba(197,192,177,0.4)] transition-[width,translate] duration-200 ease-out"
        style={{ width: thumb.width, translate: `${thumb.left}px 0` }}
      />
      {TABS.map((tab) => {
        const active = tab.key === value;
        const Icon = tab.icon;
        return (
          <button
            key={tab.key}
            ref={(node) => {
              tabRefs.current[tab.key] = node;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.key)}
            className={cn(
              "relative z-10 flex h-[26px] shrink-0 cursor-pointer items-center justify-center gap-1.5 px-3.5",
              "text-[13px] font-medium whitespace-nowrap transition-colors duration-150 outline-none",
              active ? "text-[#201515]" : "text-[#939084] hover:text-[#36342e]",
            )}
          >
            <Icon className={cn("h-3.5 w-3.5 transition-colors", active && "text-[#ff4f00]")} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
