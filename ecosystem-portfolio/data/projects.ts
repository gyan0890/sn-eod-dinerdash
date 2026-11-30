// Synced from Notion via Claude MCP connector — 2026-11-27
export type Category =
  | "DeFi"
  | "Gaming & NFTs"
  | "RWA"
  | "AI"
  | "Privacy"
  | "Infrastructure"
  | "Developer Tools"
  | "Social & Identity";

export interface Project {
  name: string;
  category: Category;
  xHandle?: string;
  website?: string;
  contractAddresses?: string[];
  tvl?: string;
  numUsers?: number;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  "DeFi": "defi",
  "Gaming & NFTs": "gaming",
  "RWA": "rwa",
  "AI": "ai",
  "Privacy": "privacy",
  "Infrastructure": "infra",
  "Developer Tools": "infra",
  "Social & Identity": "gaming",
};

export const CATEGORY_HEX: Record<Category, string> = {
  "DeFi": "#3b82f6",
  "Gaming & NFTs": "#a855f7",
  "RWA": "#eab308",
  "AI": "#22c55e",
  "Privacy": "#f97316",
  "Infrastructure": "#6b7280",
  "Developer Tools": "#6b7280",
  "Social & Identity": "#a855f7",
};

export const ALL_CATEGORIES: Category[] = [
  "DeFi",
  "Gaming & NFTs",
  "RWA",
  "AI",
  "Privacy",
  "Infrastructure",
  "Developer Tools",
  "Social & Identity",
];

export const projects: Project[] = [
  {
    name: "OffMarket",
    category: "DeFi",
    xHandle: "OffMarketcx",
    contractAddresses: [
      "0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a",
      "0x009067f35d2cab3cb933f3d78793660402026f8fa31e041ca2cab4a8e9a49092",
      "0x03a7e7f34e530f8ec00b1ff7eaca90a136311d9da7cb17a73203f813b56c86cb",
    ],
  },
  { name: "SuperVega", category: "DeFi", xHandle: "SuperVegaXYZ" },
  { name: "Ekubo", category: "DeFi", xHandle: "EkuboProtocol" },
  { name: "DeFa by InvoiceMate", category: "DeFi", xHandle: "defaprimitive" },
  { name: "Endur", category: "DeFi", xHandle: "endurfi", website: "https://www.endur.fi" },
  { name: "DashX", category: "DeFi" },
  { name: "STRKFarm", category: "DeFi" },
  { name: "Arcx", category: "DeFi" },
  { name: "Haven", category: "DeFi" },
  { name: "Loot Survivor", category: "Gaming & NFTs", xHandle: "LootSurvivor", website: "https://survivor.realms.world" },
  { name: "CorsAir", category: "Gaming & NFTs", website: "https://playcorsair.xyz" },
  {
    name: "Medieval Tech",
    category: "Gaming & NFTs",
    contractAddresses: [
      "0x04beec9af84d93aa84a6b5c71033ade6fa0de40a2359d8599170a6d544ccbf30",
      "0x06fdc6d75d1cf67e85264a7fdc1526784239d98b6e92b448083056b1d695e6d7",
      "0x03ce374b612858e7cf674821f1f17b48b0000c1d45b659e1a2fb532adee499de",
      "0x05091800bc514678dfc8d409d7baa506791f3b589b283a795176fd307e20945c",
      "0x01fd30557f4cc878c0f269b47917576481a752fe52a3b384536deafd6a857a03",
      "0x06f63afcf7b5251c82df3b01090b2b43e81727ec5350f7f0a3a6f43203bcc63a",
      "0x00c79fb09624ed4dc9cab576c88675e41b2597488c59b9f8cda22a10295809de",
      "0x0486a8a492759a4ab622ea19a3f1a6e5b2e784fb6c672346b033f8b7dfc8edd5",
      "0x01a82fdc46fe31baa218af8a74e1f64318199e8f4c40acf5e2039e3280daee7d",
      "0x01036cc389d07693bab59080cc4a89df2db9000109530423f520e61adc8b0040",
    ],
  },
  {
    name: "Spiko",
    category: "RWA",
    website: "https://spiko.io",
    tvl: "~$2.9B AUM (T-Bills MMFs: USTBL, EUTBL, SPKCC)",
  },
  { name: "Effisend", category: "AI", xHandle: "Effisend_" },
  { name: "Chance.cc", category: "AI", xHandle: "Chance_", website: "https://chance.cc" },
  { name: "Zylith", category: "Privacy", xHandle: "ZylithFi", website: "https://app.zylith.fi" },
  { name: "Aegis (Prism & Reach)", category: "Infrastructure", xHandle: "Aegis_fyi" },
  { name: "Troves", category: "DeFi", website: "https://troves.fi" },
  {
    name: "Avnu",
    category: "DeFi",
    xHandle: "avnu_fi",
    website: "https://avnu.fi",
    contractAddresses: [
      "0x0492139c56Af6faF77119b6Bca3B6D40F559aF6B7B23778F068dd9cA08E407c5",
      "0x04270219d365d6B017231b52e92B3fb5d7C8378b05e9Abc97724537a80E93b0f",
    ],
  },
  { name: "Vesu", category: "DeFi", xHandle: "vesuxyz", website: "https://vesu.xyz" },
];
