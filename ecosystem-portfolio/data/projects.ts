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
    contractAddresses: [
      "0x00000005dd3d2f4429af886cd1a3b08289dbcea99a294197e9eb43b0e0325b4b",
      "0x02e0af29598b407c8716b17f6d2795eca1b471413fa03fb145a5e33722184067",
      "0x07b696af58c967c1b14c9dde0ace001720635a660a8e90c565ea459345318b30",
      "0x0199741822c2dc722f6f605204f35e56dbc23bceed54818168c4c49e4fb8737e",
      "0x02a3ed03046e1042e193651e3da6d3c973e3d45c624442be936a374380a78bb5",
      "0x053499f7aa2706395060fe72d00388803fb2dcc111429891ad7b2d9dcea29acd",
      "0x064bdb4094881140bc39340146c5fcc5a187a98aec5a53f448ac702e5de5067e",
    ],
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
    contractAddresses: [
      "0x029edbca81c979decd6ee02205127e8b10c011bca1d337141170095eba690931",
      "0x00518a66e579f9eb1603f5ffaeff95d3f013788e9c37ee94995555026b9648b6",
      "0x030dee638065962eb3642ca54aa48e9e2cd98536bc90b64b99bb306c1db30698",
    ],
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
    contractAddresses: [
      "0x037ad81bcfa789e849216f5ea973c6ac22b5c9cdb05c29e9d5667252440d8300",
    ],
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
    contractAddresses: [
      "0x0636a3f51cc37f5729e4da4b1de6a8549a28f3c0d5bf3b17f150971e451ff9c2",
      "0x0613a26e199f9bafa9418567f4ef0d78e9496a8d6aab15fba718a2ec7f2f2f69",
      "0x00cc6a5153ca56293405506eb20826a379d982cd738008ef7e808454d318fb81",
      "0x011cd83d2a8c4da86da7b2e2351e9d073568b2fe0fef00dbbdab03ebfc7923b9",
      "0x05d499cd333757f461a0bedaca3dfc4d77320c773037e0aa299f22a6dbfdc03a",
    ],
  },
  {
    name: "Avnu",
    category: "DeFi",
    description: "DEX aggregator and intent-based trading routing on Starknet",
    xHandle: "avnu_fi",
    website: "https://avnu.fi",
    contractAddresses: [
      "0x0492139c56af6faf77119b6bca3b6d40f559af6b7b23778f068dd9ca08e407c5",
      "0x04270219d365d6b017231b52e92b3fb5d7c8378b05e9abc97724537a80e93b0f",
      "0x0426dcd1ab5fa2f852f138d07cb37708b00a4db999677fe2d0c9a440702dbe5e",
      "0x0127021a1b5a52d3174c2ab077c2b043c80369250d29428cee956d76ee51584f",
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
    contractAddresses: [
      "0x03760f903a37948f97302736f89ce30290e45f441559325026842b7a6fb388c0",
      "0x000fe4bfb1b353ba51eb34dff963017f94af5a5cf8bdf3dfc191c504657f3c05",
      "0x07964760e90baa28841ec94714151e03fbc13321797e68a874e88f27c9d58513",
      "0x06b895ba904fb8f02ed0d74e343161de48e611e9e771be4cc2c997501dbfb418",
      "0x0451fe483d5921a2919ddd81d0de6696669bccdacd859f72a4fba7656b97c3b5",
      "0x03976cac265a12609934089004df458ea29c776d77da423c96dc761d09d24124",
    ],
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
    contractAddresses: [
      "0x023f86f5b4702f6ba114b82fb73448c58aad8f37a28b508b80bf129ee1edc405",
      "0x018108b32cea514a78ef1b0e4a0753e855cdf620bc0565202c02456f618c4dc4",
      "0x050897ea9df71b661b8eac53162be37552e729ee9d33a6f9ae0b61c95a11209e",
      "0x027838dea749f41c6f8a44fcfa791788e6101080c1b3cd646a361f653ad10e2d",
      "0x02798a8dc91bf1ef502cf8710751d26128fdf8e9d0823522fc08632ecc9172e8",
    ],
  },
  {
    name: "CorsAir",
    category: "Gaming & NFTs",
    description: "Naval battle strategy game with NFT ships and on-chain combat",
    website: "https://playcorsair.xyz",
    grant: { type: "Propulsion" },
    contractAddresses: [
      "0x01396d5df31922799610a9710bc69c5cb59c3427b400403d43c198de5d0003e3", // Score / on-chain runs
      "0x06c8b06fb6a94f3ae9b26c87b1baacc4a7a1f2e0184870c957728b5d17bd0202", // NFT collection
    ],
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
    contractAddresses: [
      "0x01f902d238fc1f371688b63323ca9c9eaac7a3f43eb6ef330377f60d0a9f9102",
      "0x01d585985a5f0e75567e63cb7066397e977bcd94f97a9ef01e1dee8b2c564be2",
    ],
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
  {
    name: "Mensis",
    category: "Consumer",
    description: "On-chain mentorship and learning platform built on Starknet",
    website: "https://mensismentor.com",
  },
  {
    name: "Medialane",
    category: "Infrastructure",
    description: "Decentralized media infrastructure and content protocol on Starknet",
    website: "https://github.com/medialane-io",
  },
];
