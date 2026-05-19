"use client";

import type { ChatIntent } from "../../chat-types";
import { T } from "../../data/tokens";
import { CategoryChip } from "./category-chip";
import { TextSlot } from "./text-slot";
import { TimeChip } from "./time-chip";
import { DEFAULT_FOLLOWER_CAP, DEFAULT_TIME_DAYS, type StructuredEditorState } from "./types";

interface StructuredEditorProps {
  intent: ChatIntent;
  state: StructuredEditorState;
  onChange: (next: StructuredEditorState) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

const LABEL_PREFIX = "我的产品：";

const PRODUCT_PLACEHOLDER = "产品类型 / 产品链接";
const COMPETITOR_PLACEHOLDER = "竞品名称或竞品链接";

/**
 * 结构化输入编辑器 —— 每个维度按自己的「锚点」(见 v2/dimensions.ts)渲染成
 * 一句可填空的「Mad Libs」自然语言句子:固定文字 + 行内槽位,让用户像读一句
 * 话一样补全搜索条件。
 *
 *  - competitor → [品类] · [时间] · [竞品文本]
 *  - scenario   → [产品文本] · [品类]
 *  - trending   → [产品文本] · [品类] · [时间]
 *  - lowFollower→ [品类] · [时间]
 *
 * 槽位复用既有控件:[品类] = CategoryChip、[时间] = TimeChip、自由文本 = TextSlot。
 */
export function StructuredEditor({
  intent,
  state,
  onChange,
  onSubmit,
  disabled,
}: StructuredEditorProps) {
  const hasProduct = state.productChip !== null || state.productNote.trim().length > 0;

  const updateCategory = (category: string) => onChange({ ...state, category });

  const updateTimeDays = (days: number) => {
    onChange({ ...state, timeDays: { ...state.timeDays, [intent]: days } });
  };

  // [产品文本] —— 直接写 productNote;手动键入即放弃已解析的 productChip。
  const updateProductNote = (note: string) => {
    onChange({ ...state, productChip: null, productNote: note });
  };

  // [竞品文本] —— 单个竞品名/链接;非空即切到手动模式,清空回到自动锚定。
  const updateCompetitor = (value: string) => {
    const trimmed = value.trim();
    onChange({
      ...state,
      brands: trimmed ? [value] : [],
      brandMode: trimmed ? "manual" : "auto",
    });
  };

  const categorySlot = (
    <CategoryChip
      value={state.category}
      hasProductFallback={hasProduct}
      onChange={updateCategory}
    />
  );

  const timeSlot = (
    <TimeChip
      value={state.timeDays[intent] ?? 90}
      defaultDays={DEFAULT_TIME_DAYS[intent] ?? 90}
      onChange={updateTimeDays}
    />
  );

  const productSlot = (
    <TextSlot
      value={state.productNote}
      placeholder={PRODUCT_PLACEHOLDER}
      onChange={updateProductNote}
      onSubmit={onSubmit}
      disabled={disabled}
    />
  );

  const competitorSlot = (
    <TextSlot
      value={state.brands[0] ?? ""}
      placeholder={COMPETITOR_PLACEHOLDER}
      onChange={updateCompetitor}
      onSubmit={onSubmit}
      disabled={disabled}
    />
  );

  return (
    <div
      data-editor-bounds
      className="text-[17px] leading-[2.05] tracking-[-0.003em]"
      style={{ color: T.charcoal }}
    >
      {intent === "competitor" ? (
        <p>
          帮我寻找在 {categorySlot} 领域的同款达人，他们 {timeSlot} 的表现，与竞品 {competitorSlot}{" "}
          非常相似。
        </p>
      ) : null}

      {intent === "scenario" ? (
        <p>
          根据我的产品 {productSlot}，结合 {categorySlot}{" "}
          领域的数据，直接给出能拍出最佳效果的达人类型。
        </p>
      ) : null}

      {intent === "trending" ? (
        <p>
          我想推广 {productSlot}，请帮我寻找 {categorySlot} 领域的爆款达人，表现时间在 {timeSlot}。
        </p>
      ) : null}

      {intent === "lowFollower" ? (
        <p>
          锁定近期爆了的低粉达人，我想找 {categorySlot} 品类，表现时间在 {timeSlot} 的高潜账号。
        </p>
      ) : null}
    </div>
  );
}

/**
 * Submit-time serialization — collapses the structured state into the single
 * string the agent flow / brief parser already understand. Each dimension
 * emits its anchor (竞品 / 产品 / 品类) plus the refinement fields it carries.
 */
export function serializeEditorState(intent: ChatIntent, state: StructuredEditorState): string {
  const productUrl = state.productChip ? `https://${state.productChip.url}` : "";
  const productNote = state.productNote.trim();
  const product = [productUrl, productNote].filter(Boolean).join(" ").trim();
  const productLine = product ? `${LABEL_PREFIX}${product}` : "";

  if (intent === "competitor") {
    const brand =
      state.brandMode === "manual" && state.brands.length > 0
        ? state.brands.join(" / ")
        : "同品类品牌";
    const days = state.timeDays.competitor ?? 90;
    const time = days === 0 ? "不限时间" : `近 ${days} 天`;
    return [productLine, `对标投过 ${brand} 的合作款，${time}内可直接建联的同品类达人`]
      .filter(Boolean)
      .join("\n");
  }

  if (intent === "scenario") {
    return productLine;
  }

  // trending / lowFollower —— 品类锚点 + 时间窗(+ 粉丝量上限)。
  const category = state.category.trim() || "产品所属品类";
  const days = state.timeDays[intent] ?? 14;
  const time = days === 0 ? "不限时间" : `近 ${days} 天`;

  if (intent === "lowFollower") {
    const cap = state.followerCap ?? DEFAULT_FOLLOWER_CAP;
    const capText = `${Math.round(cap / 10_000)} 万`;
    return [
      productLine,
      `对标品类「${category}」，找${time}内、粉丝量 ${capText}以下的低粉爆款达人`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [productLine, `对标品类「${category}」，找${time}内品类爆款组合相似、可立刻触达的达人`]
    .filter(Boolean)
    .join("\n");
}

/**
 * @deprecated 提交门禁已改为按维度锚点判定 —— 用 `isAnchorSatisfied`
 * (v2/dimensions.ts) 替代。保留此函数仅为兼容仍在引用它的旧入口。
 */
export function isEditorEmpty(state: StructuredEditorState): boolean {
  return state.productChip === null && state.productNote.trim().length === 0;
}
