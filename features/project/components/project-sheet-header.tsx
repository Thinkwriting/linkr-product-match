"use client";

import { ArrowUpRight, Check, ChevronDown, Package, Pencil, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  getProjectStatusDotClass,
  getProjectStatusLabel,
  getProjectStatusPillClass,
  type ProjectCurrency,
  type ProjectDrawerMode,
  type ProjectProduct,
  type WorkspaceProjectDraft,
  type WorkspaceProjectStatus,
} from "@/features/project/components/project-context";
import { ProjectProductCard } from "@/features/project/components/project-product-card";
import { ProjectStatusSelect } from "@/features/project/components/project-status-select";
import {
  CURRENCY_OPTIONS,
  FieldLabel,
  TextInput,
} from "@/features/project/components/project-sheet-fields";
import { cn } from "@/lib/utils";

// 抽屉顶部 = 项目信息区。一个项目绑定一个产品（1:1），所以项目字段（名称 / 状态 /
// 时间 / 预算）和产品字段都融在这一块里 —— 不再把产品拆到下面的 Tab。
// 一个「编辑」按钮整块切换预览 / 编辑，编的就是同一块东西，不会割裂。
//
// 浏览态（方案 C · 折叠抽屉版）：去掉米色大色块和阴影，改走 Vercel / Attio 式
// 极简克制风格 —— 用间距与字色深浅区分层级，底部留一条极细沙色分割线收边。
//   第一层：状态标签 + 项目名（h2）+ 编辑按钮（最右，极弱化）
//   第二层：单行 meta —— 时间区间 | 预算
//   第三层：产品摘要折叠触发器（产品名 + 目标建联人数透出 + 箭头）
//   第四层：折叠展开内容（品类 / 品牌 / 链接，默认隐藏）

// 编辑态仍维持原有的米色信息区底色，与浏览态的克制风格区分开。
const EDIT_BG = "bg-[#f5f1e7]";

const CURRENCY_SYMBOL: Record<ProjectCurrency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CNY: "¥",
};

type UpdateField = <K extends keyof WorkspaceProjectDraft>(
  key: K,
  value: WorkspaceProjectDraft[K],
) => void;

interface FieldErrors {
  name?: string;
  endDate?: string;
  budgetAmount?: string;
  product?: { name?: string; category?: string };
}

function formatRange(start: string, end: string): string {
  if (start && end) return `${start} → ${end}`;
  if (start) return `${start} 开始`;
  if (end) return `截止 ${end}`;
  return "未设置时间范围";
}

export function ProjectSheetHeader({
  mode,
  status,
  draft,
  errors,
  editing,
  onUpdate,
  onUpdateProduct,
  onTargetChange,
  onStatusChange,
  onEdit,
  onDone,
  onClose,
}: {
  mode: ProjectDrawerMode;
  status: WorkspaceProjectStatus;
  draft: WorkspaceProjectDraft;
  errors: FieldErrors;
  editing: boolean;
  onUpdate: UpdateField;
  onUpdateProduct: (patch: Partial<ProjectProduct>) => void;
  onTargetChange: (value: number | null) => void;
  onStatusChange: (status: WorkspaceProjectStatus) => void;
  onEdit: () => void;
  onDone: () => void;
  onClose: () => void;
}) {
  const displayName = draft.name.trim() || (mode === "create" ? "新建项目" : "未命名项目");
  const budget = draft.budgetAmount.trim()
    ? `${CURRENCY_SYMBOL[draft.budgetCurrency]}${draft.budgetAmount.trim()}`
    : "未设置预算";

  const statusControl =
    mode === "edit" ? (
      <ProjectStatusSelect value={status} onChange={onStatusChange} />
    ) : (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium",
          getProjectStatusPillClass(status),
        )}
      >
        <span
          className={cn("h-2 w-2 rounded-full", getProjectStatusDotClass(status))}
          aria-hidden
        />
        {getProjectStatusLabel(status)}
      </span>
    );

  const closeButton = (
    <Button
      unstyled
      type="button"
      onClick={onClose}
      aria-label="关闭"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#939084] transition-colors hover:bg-[#eceae3] hover:text-[#201515]"
    >
      <X className="h-4 w-4" />
    </Button>
  );

  if (!editing) {
    return (
      <ProjectHeaderPreview
        statusControl={statusControl}
        displayName={displayName}
        startDate={draft.startDate}
        endDate={draft.endDate}
        budget={budget}
        product={draft.product}
        outreachTarget={draft.outreachTarget ?? null}
        onEdit={onEdit}
        closeButton={closeButton}
      />
    );
  }

  // 编辑态 —— 产品字段直接接在项目字段下方，不再写「产品」小标题。
  const productSection = (
    <div className="mt-5">
      <ProjectProductCard
        product={draft.product}
        editing={editing}
        error={errors.product}
        outreachTarget={draft.outreachTarget ?? null}
        onUpdate={onUpdateProduct}
        onTargetChange={onTargetChange}
      />
    </div>
  );

  // 编辑态铺平整个抽屉：占满剩余高度并自身滚动，让表单整体向下铺完，
  // 不依赖头部下方再单独留一块滚动区。
  return (
    <div className={cn(EDIT_BG, "flex-1 overflow-y-auto px-6 py-4")}>
      <div className="flex items-center gap-3">
        {statusControl}
        <div className="flex-1" />
        {mode === "edit" ? (
          <Button
            unstyled
            type="button"
            onClick={onDone}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c5c0b1] bg-[#fffefb] px-3 py-1.5 text-xs font-medium text-[#36342e] transition-colors hover:bg-[#eceae3]"
          >
            <Check className="h-3.5 w-3.5" />
            完成编辑
          </Button>
        ) : null}
        {closeButton}
      </div>

      <div className="mt-3 space-y-3">
        <div>
          <FieldLabel label="项目名称" required />
          <TextInput
            value={draft.name}
            onChange={(value) => onUpdate("name", value)}
            placeholder="例如：Q2 夏季 Campaign"
            error={errors.name}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel label="开始时间" />
            <TextInput
              type="date"
              value={draft.startDate}
              onChange={(value) => onUpdate("startDate", value)}
              placeholder=""
            />
          </div>
          <div>
            <FieldLabel label="结束时间" />
            <TextInput
              type="date"
              value={draft.endDate}
              onChange={(value) => onUpdate("endDate", value)}
              placeholder=""
              error={errors.endDate}
            />
          </div>
        </div>
        <div>
          <FieldLabel label="预算" />
          <div className="grid grid-cols-[1fr_104px] gap-2">
            <TextInput
              type="number"
              value={draft.budgetAmount}
              onChange={(value) => onUpdate("budgetAmount", value)}
              placeholder="例如：5000"
              error={errors.budgetAmount}
            />
            <select
              value={draft.budgetCurrency}
              onChange={(event) =>
                onUpdate("budgetCurrency", event.target.value as ProjectCurrency)
              }
              className="rounded-lg border border-[#c5c0b1] bg-[#fffefb] px-3 py-2.5 text-sm text-[#201515] focus:border-[#ff4f00]/35 focus:outline-none"
            >
              {CURRENCY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {productSection}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 浏览态头部（方案 C · 折叠抽屉版）
// ─────────────────────────────────────────────────────────────────────────────

// 单行 meta 分隔符 —— 极细竖线，走沙色。
function MetaDivider() {
  return <span aria-hidden className="h-3 w-px bg-[#d8d3c4]" />;
}

function ProjectHeaderPreview({
  statusControl,
  displayName,
  startDate,
  endDate,
  budget,
  product,
  outreachTarget,
  onEdit,
  closeButton,
}: {
  statusControl: React.ReactNode;
  displayName: string;
  startDate: string;
  endDate: string;
  budget: string;
  product: ProjectProduct;
  outreachTarget: number | null;
  onEdit: () => void;
  closeButton: React.ReactNode;
}) {
  // 第四层折叠内容默认收起。
  const [expanded, setExpanded] = useState(false);

  const productName = product.name.trim();
  const category = product.category.trim();
  const brand = product.brand.trim();
  const link = product.link.trim();
  const briefUrl = product.briefUrl.trim();
  const briefName = product.briefName.trim();

  // 折叠内容里的静态字段，紧凑 Key: Value 排列。链接保留原有跳转逻辑。
  const detailRows: { key: string; label: string; value: React.ReactNode }[] = [];
  if (category) detailRows.push({ key: "category", label: "品类", value: category });
  if (brand) detailRows.push({ key: "brand", label: "品牌", value: brand });
  if (link) {
    detailRows.push({
      key: "link",
      label: "链接",
      value: (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[#ff4f00] transition-colors hover:text-[#e04700]"
        >
          产品链接
          <ArrowUpRight className="h-3 w-3" />
        </a>
      ),
    });
  }
  if (briefUrl) {
    detailRows.push({
      key: "brief",
      label: "Brief",
      value: (
        <a
          href={briefUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[#ff4f00] transition-colors hover:text-[#e04700]"
        >
          {briefName || "Brief"}
          <ArrowUpRight className="h-3 w-3" />
        </a>
      ),
    });
  }

  return (
    <div className="border-b border-[#eceae3] px-6 pt-4 pb-2">
      {/* 第一层：状态标签 + 项目名 + 编辑按钮（最右、极弱化）+ 关闭。 */}
      <div className="flex items-center gap-3">
        {statusControl}
        <h2 className="min-w-0 flex-1 truncate text-lg font-semibold text-[#201515]">
          {displayName}
        </h2>
        <Button
          unstyled
          type="button"
          onClick={onEdit}
          aria-label="编辑项目"
          className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#b5b2aa] transition-colors hover:bg-[#eceae3] hover:text-[#36342e]"
        >
          <Pencil className="h-3.5 w-3.5" />
          编辑
        </Button>
        {closeButton}
      </div>

      {/* 第二层：单行 meta —— 时间区间 | 预算，字号小、颜色浅。 */}
      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 pl-0.5 text-[13px] text-[#939084]">
        <span className="tabular-nums">{formatRange(startDate, endDate)}</span>
        <MetaDivider />
        <span className="inline-flex items-center gap-1">
          <span>预算</span>
          <span className="font-medium text-[#54514a] tabular-nums">{budget}</span>
        </span>
      </div>

      {/* 第三层：产品摘要折叠触发器。点击整行展开 / 收起第四层。
          白底 + 向内凹的内阴影、不带外层线框 —— 读起来像一道嵌进头部的凹槽，
          而不是浮在表面的卡片；hover 时内阴影略加深以反馈可点击。 */}
      <Button
        unstyled
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="group mt-2.5 flex w-full items-center gap-2.5 rounded-lg bg-[#fffefb] px-2.5 py-2 text-left shadow-[inset_0_1px_3px_rgba(32,21,21,0.08)] transition-shadow hover:shadow-[inset_0_1px_5px_rgba(32,21,21,0.12)]"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#fff1ec]">
          <Package className="h-3.5 w-3.5 text-[#ff4f00]" />
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#201515]">
          {productName || <span className="font-normal text-[#939084]">未填写产品名称</span>}
        </span>
        <span className="shrink-0 text-[11px] text-[#b5b2aa]">
          目标建联人数{" "}
          <span className="font-medium text-[#939084] tabular-nums">
            {outreachTarget != null ? `${outreachTarget} 人` : "未设置"}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[#b5b2aa] transition-transform duration-200 group-hover:text-[#939084]",
            expanded && "rotate-180",
          )}
          aria-hidden
        />
      </Button>

      {/* 第四层：折叠展开内容 —— 平滑展开，左侧极细引导线表层级关系。 */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          {detailRows.length > 0 ? (
            <dl className="my-1 ml-[18px] space-y-1.5 border-l border-[#eceae3] py-1 pl-3.5 text-[13px]">
              {detailRows.map((row) => (
                <div key={row.key} className="flex items-baseline gap-2">
                  <dt className="w-9 shrink-0 text-[#b5b2aa]">{row.label}</dt>
                  <dd className="min-w-0 flex-1 truncate text-[#36342e]">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="my-1 ml-[18px] border-l border-[#eceae3] py-1 pl-3.5 text-[13px] text-[#b5b2aa]">
              暂无更多产品信息
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
