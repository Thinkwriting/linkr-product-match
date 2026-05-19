"use client";

import { Globe } from "lucide-react";

import {
  deriveProjectTimeHealth,
  getProjectUpcoming,
  summarizeProject,
} from "@/features/outreach/lib/project-summary";
import { CampaignOutputSummary } from "@/features/project/components/campaign/output-summary";
import { CampaignPlacementQuality } from "@/features/project/components/campaign/placement-quality";
import { CampaignTimeHealth } from "@/features/project/components/campaign/time-health";
import { CampaignUpcomingWeek } from "@/features/project/components/campaign/upcoming-week";
import { PlatformIcon } from "@/features/discovery/components/platform-icons";
import type { PlatformId } from "@/features/discovery/types";
import type {
  ProjectDrawerMode,
  WorkspaceProject,
  WorkspaceProjectDraft,
} from "@/features/project/components/project-context";
import { CPM_COUNTRY_DICT } from "@/features/settings/data/cpm-countries";

// 「营销方案」Tab —— 分两段，从"项目现在怎么样"到"方案当初定了什么"：
//   ① 项目进展：时间健康度 → 产出概况 → 投放质量小结 → 即将发生。
//      四段按"时间 → 产出量 → 产出质量 → 下一步"递进，仅编辑已存在项目时出现。
//   ② 方案要点：目标市场 / 投放平台 / 目标受众 / 核心卖点，由「博主发现」自动
//      回填，只读；为空写「暂无」。重构为纯文本 Key-Value 列表 —— 去掉所有 Tag
//      色块、描边、阴影，回归纯白背景，靠固定宽度 Key 列 + 字色深浅区分层级。
// 产品信息已上移到抽屉顶部的项目信息区，不在这里。

// 把一段自动回填的文本拆成「一条条」—— 兼容换行与中英文标点分隔。
function splitToItems(text: string): string[] {
  return text
    .split(/[\n、，,；;]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

// 国家名 → 国旗 emoji；匹配 cpm-countries 字典里的中文名或别名（兼容英文 / 简称）。
function getMarketFlag(name: string): string | null {
  const key = name.trim().toLowerCase();
  const hit = CPM_COUNTRY_DICT.find(
    (country) =>
      country.name.toLowerCase() === key ||
      country.aliases?.some((alias) => alias.toLowerCase() === key),
  );
  return hit?.flag ?? null;
}

// 平台名 → PlatformIcon 的 id；无法识别时返回 null（只展示文字，不强塞图标）。
function getPlatformId(name: string): PlatformId | null {
  const key = name.trim().toLowerCase();
  if (key === "tiktok" || key === "tt" || key === "抖音") return "tiktok";
  if (key === "instagram" || key === "ig" || key === "ins") return "instagram";
  if (key === "youtube" || key === "yt" || key === "ytb") return "youtube";
  return null;
}

export function ProjectSheetCampaignTab({
  draft,
  mode,
  project,
}: {
  draft: WorkspaceProjectDraft;
  mode: ProjectDrawerMode;
  project?: WorkspaceProject;
}) {
  const audienceItems = splitToItems(draft.targetAudience);
  const sellingItems = splitToItems(draft.sellingPoints);

  return (
    <div className="space-y-5">
      {mode === "edit" && project ? <ProjectProgress draft={draft} project={project} /> : null}

      {/* 方案要点 —— Key-Value 列表，每项一行，无色块。目标市场带国旗、
          投放平台带 logo，两行用同一套「图标 + 文字」单元，视觉对齐统一。 */}
      <dl className="divide-y divide-[#f1efe9]">
        <MarketKeyValue label="目标市场" values={draft.targetMarkets} />
        {/* 只展示用户实际选择的投放平台 —— 没选的平台不出现。 */}
        <PlatformKeyValue label="投放平台" values={draft.platforms} />
        <ListKeyValue label="目标受众" items={audienceItems} />
        <ListKeyValue label="核心卖点" items={sellingItems} />
      </dl>
    </div>
  );
}

// Key 列固定宽度，确保所有属性名垂直左对齐。
const KEY_CLASS = "w-[68px] shrink-0 pt-px text-[13px] text-[#939084]";

// 行内「图标 + 文字」单元 —— 目标市场 / 投放平台共用同一形态，确保两行对齐统一。
// 每个值是一个 inline-flex 单元，多值靠间距并排，不用逗号或分隔符。
function IconValueRow({
  label,
  units,
}: {
  label: string;
  units: { key: string; icon: React.ReactNode; text: string }[];
}) {
  return (
    <div className="flex gap-3 py-2">
      <dt className={KEY_CLASS}>{label}</dt>
      <dd className="min-w-0 flex-1">
        {units.length > 0 ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {units.map((unit) => (
              <span key={unit.key} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center"
                >
                  {unit.icon}
                </span>
                <span className="text-sm font-medium text-[#201515]">{unit.text}</span>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-sm">
            <EmptyValue />
          </span>
        )}
      </dd>
    </div>
  );
}

// 目标市场 —— 每个国家前置国旗 emoji，识别不到国旗时回退到一个中性地标占位。
function MarketKeyValue({ label, values }: { label: string; values: string[] }) {
  const units = values
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .map((value, index) => {
      const flag = getMarketFlag(value);
      return {
        key: `${index}-${value}`,
        icon: flag ? (
          <span className="text-[15px] leading-none">{flag}</span>
        ) : (
          <Globe className="h-3.5 w-3.5 text-[#939084]" />
        ),
        text: value,
      };
    });
  return <IconValueRow label={label} units={units} />;
}

// 投放平台 —— 每个平台前置品牌 logo（彩色），识别不到时不强塞图标。
function PlatformKeyValue({ label, values }: { label: string; values: string[] }) {
  const units = values
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .map((value, index) => {
      const platformId = getPlatformId(value);
      return {
        key: `${index}-${value}`,
        icon: platformId ? <PlatformIcon id={platformId} colored size={16} /> : null,
        text: value,
      };
    });
  return <IconValueRow label={label} units={units} />;
}

// 长文本 Key-Value —— 用于目标受众 / 核心卖点。Key 顶部对齐，Value 走无序列表，
// 极小低对比小圆点作 bullet，行距舒适避免拥挤。
function ListKeyValue({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex gap-3 py-2">
      <dt className={KEY_CLASS}>{label}</dt>
      <dd className="min-w-0 flex-1">
        {items.length > 0 ? (
          <ul className="space-y-1">
            {items.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex gap-2 text-sm leading-relaxed text-[#201515]"
              >
                <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#c5c0b1]" />
                <span className="min-w-0 flex-1 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-sm">
            <EmptyValue />
          </span>
        )}
      </dd>
    </div>
  );
}

function EmptyValue() {
  return <span className="text-[#b5b2aa]">暂无</span>;
}

// 项目进展 —— 把 project-summary 的派生指标按叙事顺序串成四张卡。
// summary / health / upcoming 在这里算一次，分发给各张卡，避免重复汇总。
function ProjectProgress({
  draft,
  project,
}: {
  draft: WorkspaceProjectDraft;
  project: WorkspaceProject;
}) {
  const summary = summarizeProject(project.id);
  const outreachTarget = draft.outreachTarget ?? null;
  const health = deriveProjectTimeHealth({
    startDate: draft.startDate,
    endDate: draft.endDate,
    outreachSent: summary.outreachSent,
    outreachTarget,
    outreachTotal: summary.outreachTotal,
  });
  const upcoming = getProjectUpcoming(project.id);

  return (
    <div className="space-y-3">
      <CampaignTimeHealth health={health} />
      <CampaignOutputSummary
        summary={summary}
        budgetAmount={draft.budgetAmount}
        outreachTarget={outreachTarget}
      />
      <CampaignPlacementQuality summary={summary} />
      <CampaignUpcomingWeek upcoming={upcoming} />
    </div>
  );
}
