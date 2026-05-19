"use client";

import { CreatorProfileHeader } from "@/features/plugin/components/creator-profile-header";
import type {
  CreatorProfile,
  CurrentDetailTab as CurrentDetailTabKey,
  SidebarTab,
} from "@/features/plugin/types";

import { CurrentTabBar } from "../current-tab-bar";
import { ContentDataPanel } from "../current-content-panel";
import { AudiencePanel } from "../current-audience-panel";

interface DiagnosticsValues {
  flopRate: number;
  hitRate: number;
  normalRange: string;
  stabilityText: string;
}

interface CurrentTabProps {
  creator: CreatorProfile;
  email: string;
  location: { flag: string; country: string };
  creatorType: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onOpenEmailSidebar: () => void;
  tags: string[];
  onAddTag: (label: string) => void;
  onRemoveTag: (label: string) => void;
  currentDetailTab: CurrentDetailTabKey;
  onChangeCurrentDetailTab: (tab: CurrentDetailTabKey) => void;
  scrapeCount: number;
  onChangeScrapeCount: (n: number) => void;
  metricsRangeMenuOpen: boolean;
  onToggleMetricsRangeMenu: () => void;
  creatorCpm: string;
  dataCheckOn: boolean;
  onToggleDataCheck: () => void;
  diagnostics: DiagnosticsValues;
  isAudienceUnlocked: boolean;
  onUnlockAudience: () => void;
  onOpenWorkspaceAudience: () => void;
  // kept for API parity with original
  onSelectSidebarTab: (tab: SidebarTab) => void;
}

// 「博主分析」页：最外层是无边框的基础信息块，下方切换「内容数据 / 受众分析」。
export function CurrentTab({
  creator,
  email,
  location,
  creatorType,
  isSaved,
  onToggleSave,
  onOpenEmailSidebar,
  tags,
  onAddTag,
  onRemoveTag,
  currentDetailTab,
  onChangeCurrentDetailTab,
  scrapeCount,
  onChangeScrapeCount,
  metricsRangeMenuOpen,
  onToggleMetricsRangeMenu,
  creatorCpm,
  dataCheckOn,
  onToggleDataCheck,
  diagnostics,
  isAudienceUnlocked,
  onUnlockAudience,
  onOpenWorkspaceAudience,
  onSelectSidebarTab,
}: CurrentTabProps) {
  void onSelectSidebarTab;

  return (
    <div className="space-y-3.5">
      {/* 基础信息块 — 方案 A 弥散层级卡片：DESIGN §6.5.2 Soft Surface · Variant 1。
          off-white (#fffdf9) 底 + 暖色三层阴影：贴合投影 + 中距投影 + 大范围环境光，
          让博主卡明确「浮」在面板最上层，再叠一圈 35% 沙色描边收边。 */}
      <div className="rounded-[8px] bg-[#fffdf9] p-3 shadow-[0_2px_4px_rgba(32,21,21,0.05),0_8px_20px_-6px_rgba(32,21,21,0.12),0_0_0_1px_rgba(197,192,177,0.35)]">
        <CreatorProfileHeader
          name={creator.name}
          handle={creator.handle}
          flag={location.flag}
          country={location.country}
          creatorType={creatorType}
          email={email}
          hasEmail={Boolean(creator.email)}
          onOpenEmailSidebar={onOpenEmailSidebar}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
          tags={tags}
          onAddTag={onAddTag}
          onRemoveTag={onRemoveTag}
        />
      </div>

      {currentDetailTab === "pricing" ? (
        <ContentDataPanel
          creator={creator}
          creatorType={creatorType}
          diagnostics={diagnostics}
          scrapeCount={scrapeCount}
          onChangeScrapeCount={onChangeScrapeCount}
          metricsRangeMenuOpen={metricsRangeMenuOpen}
          onToggleMetricsRangeMenu={onToggleMetricsRangeMenu}
          creatorCpm={creatorCpm}
          dataCheckOn={dataCheckOn}
          onToggleDataCheck={onToggleDataCheck}
          tabBar={<CurrentTabBar value={currentDetailTab} onChange={onChangeCurrentDetailTab} />}
        />
      ) : (
        <>
          <div className="px-1">
            <CurrentTabBar value={currentDetailTab} onChange={onChangeCurrentDetailTab} />
          </div>
          <AudiencePanel
            creator={creator}
            isUnlocked={isAudienceUnlocked}
            onUnlock={onUnlockAudience}
            onOpenWorkspace={onOpenWorkspaceAudience}
          />
        </>
      )}
    </div>
  );
}
