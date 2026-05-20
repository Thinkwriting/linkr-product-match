export interface DemoCasePlatform {
  name: string;
  primary: boolean;
}

export interface DemoCaseBloggerType {
  title: string;
  fans: string;
  reason: string;
}

export interface DemoCaseProduct {
  name: string;
  price: string;
  platform: string;
  category: string;
  insight: string;
}

export interface DemoCaseProjections {
  views: string;
  engagement: string;
  budget: string;
}

export interface DemoCase {
  id: string;
  label: string;
  product: DemoCaseProduct;
  bloggerTypes: DemoCaseBloggerType[];
  contentDirections: string[];
  platforms: DemoCasePlatform[];
  projections: DemoCaseProjections;
}

export const DEMO_CASES: DemoCase[] = [
  {
    id: "skincare",
    label: "美妆护肤",
    product: {
      name: "韩国大米发酵温和卸妆膏 100ml",
      price: "$21.99",
      platform: "Amazon US",
      category: "Beauty & Skincare",
      insight:
        "高复购消耗品，用户决策靠「真人卸妆效果」而非成分表。防水彩妆一揉就化的视觉冲击力，天然适合短视频前 3 秒抓眼球。",
    },
    bloggerTypes: [
      {
        title: "成分党 / 护肤测评",
        fans: "1.5万 — 5万粉 · 互动率 4%-8%",
        reason: "深度测评建立信任，受众对成分和效果敏感，转化链路短",
      },
      {
        title: "生活方式 / Get Ready With Me",
        fans: "3万 — 10万粉 · 互动率 3%-6%",
        reason: "日常妆容中自然植入，晚间卸妆环节就是天然广告位",
      },
      {
        title: "宿舍 Vlogger / 真实素人",
        fans: "3K — 1万粉 · 互动率 6%-12%",
        reason: "before/after 半脸对比可信度高，UGC 内容容易二次传播",
      },
    ],
    contentDirections: [
      "半边脸全妆 → 15 秒揉开 → 左右脸对比",
      "5 款卸妆产品真人横评，谁最快卸干净",
      "沉浸式晚间护肤 ASMR（卸妆膏 C 位）",
    ],
    platforms: [
      { name: "TikTok", primary: true },
      { name: "Instagram Reels", primary: false },
      { name: "YouTube Shorts", primary: false },
    ],
    projections: {
      views: "18-42万",
      engagement: "1.5-4万",
      budget: "$3-5K",
    },
  },
  {
    id: "home",
    label: "家居生活",
    product: {
      name: "智能落日氛围感香薰加湿器",
      price: "$48.00",
      platform: "Amazon US",
      category: "Home & Living",
      insight:
        "解决的不是「加湿」，是「10 平米出租屋怎么拍出高级感」。落日灯 + 香薰 + 加湿三合一，社交媒体出片率极高。",
    },
    bloggerTypes: [
      {
        title: "家居美学 / Room Tour",
        fans: "2万 — 8万粉 · 互动率 3%-6%",
        reason: "桌面/房间布置类内容自带传播力，产品是天然道具",
      },
      {
        title: "治愈系 / 睡前仪式感",
        fans: "5K — 1.5万粉 · 互动率 5%-10%",
        reason: "ASMR / 氛围感内容受众精准，夜间场景转化率高",
      },
      {
        title: "Amazon Finds / 好物推荐",
        fans: "5万 — 20万粉 · 互动率 2.5%-5%",
        reason: "$50 以下送礼清单常客，乔迁/生日场景强关联",
      },
    ],
    contentDirections: [
      "10 平米租房 → 一键开灯 → 变希尔顿氛围",
      "$50 以下乔迁礼物清单（香薰灯 C 位）",
      "睡前 3 分钟仪式感 ASMR（落日灯光渐变）",
    ],
    platforms: [
      { name: "TikTok", primary: true },
      { name: "Instagram Reels", primary: true },
    ],
    projections: {
      views: "30-80万",
      engagement: "2-6万",
      budget: "$2.5-4.5K",
    },
  },
  {
    id: "tech",
    label: "3C 数码",
    product: {
      name: "折叠式三合一旅行无线充电站（MagSafe）",
      price: "$39.90",
      platform: "Amazon US",
      category: "Tech Accessories",
      insight:
        "苹果三件套用户的刚需痛点——出差带 3 根线太狼狈。折叠收纳 + 同时充 3 台设备，购买动机是「体面感」不是「充电速度」。",
    },
    bloggerTypes: [
      {
        title: "极简数码 / EDC 测评",
        fans: "3万 — 10万粉 · 互动率 3%-6%",
        reason: "设备评测天然匹配，受众对苹果配件付费意愿高",
      },
      {
        title: "旅行达人 / 出差博主",
        fans: "1万 — 3万粉 · 互动率 4%-8%",
        reason: "行李箱/背包好物是高频内容类型，充电站是完美单品",
      },
      {
        title: "效率工具 / 桌面美学",
        fans: "5K — 2万粉 · 互动率 5%-10%",
        reason: "桌面整理类内容出片率高，产品折叠展开有视觉张力",
      },
    ],
    contentDirections: [
      "黑暗床头摸线 → 磁吸一放就吸住 → 第二天满电出门",
      "登机包只带这 5 样（充电站替代 3 根线）",
      "苹果三件套官方没出的配件，$40 搞定",
    ],
    platforms: [
      { name: "TikTok", primary: true },
      { name: "YouTube Shorts", primary: false },
      { name: "Instagram Reels", primary: false },
    ],
    projections: {
      views: "20-60万",
      engagement: "1.5-5万",
      budget: "$3.5-5.5K",
    },
  },
];
