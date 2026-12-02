// Synced from Notion via Claude MCP connector — 2026-12-01
export type Category =
  | "DeFi"
  | "Gaming & NFTs"
  | "RWA"
  | "AI"
  | "Privacy"
  | "Infrastructure"
  | "Developer Tools"
  | "Consumer"
  | "Coming Soon";

export interface Grant {
  type: "Seed" | "Growth" | "Propulsion";
  status?: string;
  amount?: number;
}

export interface Project {
  name: string;
  category: Category;
  additionalCategories?: Category[];
  description?: string;
  xHandle?: string;
  website?: string;
  contractAddresses?: string[];
  tvl?: string;
  grant?: Grant;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  "DeFi": "defi",
  "Gaming & NFTs": "gaming",
  "RWA": "rwa",
  "AI": "ai",
  "Privacy": "privacy",
  "Infrastructure": "infra",
  "Developer Tools": "infra",
  "Consumer": "gaming",
  "Coming Soon": "infra",
};

export const CATEGORY_HEX: Record<Category, string> = {
  "DeFi": "#3b82f6",
  "Gaming & NFTs": "#a855f7",
  "RWA": "#eab308",
  "AI": "#22c55e",
  "Privacy": "#f97316",
  "Infrastructure": "#6b7280",
  "Developer Tools": "#6b7280",
  "Consumer": "#ec4899",
  "Coming Soon": "#64748b",
};

export const ALL_CATEGORIES: Category[] = [
  "DeFi",
  "Gaming & NFTs",
  "RWA",
  "AI",
  "Privacy",
  "Infrastructure",
  "Developer Tools",
  "Consumer",
  "Coming Soon",
];

export const projects: Project[] = [
  {
    name: "OffMarket",
    category: "DeFi",
    description: "OTC derivatives and options trading for large Starknet positions",
    xHandle: "OffMarketcx",
    contractAddresses: [
      "0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a",
      "0x009067f35d2cab3cb933f3d78793660402026f8fa31e041ca2cab4a8e9a49092",
      "0x03a7e7f34e530f8ec00b1ff7eaca90a136311d9da7cb17a73203f813b56c86cb",
    ],
  },
  {
    name: "SuperVega",
    category: "DeFi",
    description: "Leveraged yield farming with automated position management",
    xHandle: "SuperVegaXYZ",
  },
  {
    name: "Ekubo",
    category: "DeFi",
    description: "Concentrated liquidity AMM with singleton architecture on Starknet",
    xHandle: "EkuboProtocol",
    grant: { type: "Growth", amount: 10000 },
  },
  {
    name: "DeFa by InvoiceMate",
    category: "DeFi",
    description: "Invoice financing and trade credit primitives on Starknet",
    xHandle: "defaprimitive",
    contractAddresses: [
      "0x03172626fd8614cfec744cd79ad50823d7e98cfa8b2064bce6f8f10924f0a250",
      "0x07ed00c528379652e6790d1b9fa2b65ee1e0004dfdfd9d6b90fb2937f9e5fc9b",
      "0x073a3abe3cd12c686da9edce750983f6fc80cc098d90f84ac1e3f86748250203",
    ],
  },
  {
    name: "Endur",
    category: "DeFi",
    description: "Liquid staking protocol for STRK tokens with auto-compounding",
    xHandle: "endurfi",
    website: "https://www.endur.fi",
  },
  {
    name: "DashX",
    category: "DeFi",
    description: "DeFi portfolio dashboard and analytics for Starknet",
    website: "https://dashx.xyz",
  },
  {
    name: "Arcx",
    category: "DeFi",
    description: "On-chain credit scoring enabling undercollateralized lending",
  },
  {
    name: "Haven",
    category: "DeFi",
    description: "Privacy-preserving stablecoin and payments protocol",
    website: "https://haven.hn",
    grant: { type: "Growth", amount: 32000 },
  },
  {
    name: "Troves",
    category: "DeFi",
    description: "Collateralized debt position protocol for minting stablecoins",
    website: "https://troves.fi",
  },
  {
    name: "Avnu",
    category: "DeFi",
    description: "DEX aggregator and intent-based trading routing on Starknet",
    xHandle: "avnu_fi",
    website: "https://avnu.fi",
    contractAddresses: [
      "0x0492139c56Af6faF77119b6Bca3B6D40F559aF6B7B23778F068dd9cA08E407c5",
      "0x04270219d365d6B017231b52e92B3fb5d7C8378b05e9Abc97724537a80E93b0f",
    ],
    grant: { type: "Propulsion" },
  },
  {
    name: "Vesu",
    category: "DeFi",
    description: "Permissionless money market protocol for lending and borrowing",
    xHandle: "vesuxyz",
    website: "https://vesu.xyz",
    grant: { type: "Growth", amount: 1000000 },
  },
  {
    name: "YieldStark",
    category: "DeFi",
    description: "Automated yield optimisation across Starknet DeFi protocols",
    website: "https://www.yieldstark.xyz",
  },
  {
    name: "Escape Saylor",
    category: "Gaming & NFTs",
    description: "Bitcoin accumulation game with on-chain economic mechanics",
    website: "https://escapesaylor.fun",
  },
  {
    name: "Loot Survivor",
    category: "Gaming & NFTs",
    description: "Fully on-chain roguelike adventure game built on Realms World",
    xHandle: "LootSurvivor",
    website: "https://survivor.realms.world",
  },
  {
    name: "CorsAir",
    category: "Gaming & NFTs",
    description: "Naval battle strategy game with NFT ships and on-chain combat",
    website: "https://playcorsair.xyz",
    grant: { type: "Propulsion" },
  },
  {
    name: "Medieval Tech",
    category: "Gaming & NFTs",
    description: "On-chain medieval RPG with crafting, combat, and economies",
    grant: { type: "Propulsion" },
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
    description: "Tokenized T-Bills and money market funds with ~$2.9B AUM",
    website: "https://spiko.io",
    tvl: "~$2.9B AUM",
  },
  {
    name: "Effisend",
    category: "Consumer",
    description: "Cross-border payment and remittance solution on Starknet",
    xHandle: "Effisend_",
  },
  {
    name: "Chance.cc",
    category: "Privacy",
    additionalCategories: ["AI"],
    description: "AI-powered private prediction markets with zero-knowledge proofs",
    xHandle: "Chance_",
    website: "https://chance.cc",
  },
  {
    name: "Zylith",
    category: "Privacy",
    description: "Privacy-preserving DeFi protocol using ZK proofs on Starknet",
    xHandle: "ZylithFi",
    website: "https://app.zylith.fi",
  },
  {
    name: "Typhoon",
    category: "Privacy",
    description: "Anonymous transaction mixer and privacy layer for Starknet",
    website: "https://www.typhoon-finance.com/app",
  },
  {
    name: "Aegis (Prism & Reach)",
    category: "Infrastructure",
    description: "Security infrastructure with risk management and monitoring tools",
    xHandle: "Aegis_fyi",
  },
  {
    name: "Taler",
    category: "Coming Soon",
    description: "Algorithmic stablecoin and lending protocol launching on Starknet",
    website: "https://app.taler.finance",
    grant: { type: "Growth", amount: 100000 },
  },
];
