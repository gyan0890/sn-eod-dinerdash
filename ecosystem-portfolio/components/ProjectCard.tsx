"use client";

import { type Project, CATEGORY_HEX } from "@/data/projects";

const categoryBg: Record<string, string> = {
  "DeFi": "bg-blue-500/10 text-blue-400 border-blue-500/30",
  "Gaming & NFTs": "bg-purple-500/10 text-purple-400 border-purple-500/30",
  "RWA": "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  "AI": "bg-green-500/10 text-green-400 border-green-500/30",
  "Privacy": "bg-orange-500/10 text-orange-400 border-orange-500/30",
  "Infrastructure": "bg-gray-500/10 text-gray-400 border-gray-500/30",
  "Developer Tools": "bg-gray-500/10 text-gray-400 border-gray-500/30",
  "Consumer": "bg-pink-500/10 text-pink-400 border-pink-500/30",
  "Coming Soon": "bg-slate-500/10 text-slate-400 border-slate-500/30",
};

const grantBg: Record<string, string> = {
  "Seed": "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  "Growth": "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  "Propulsion": "bg-violet-500/10 text-violet-400 border-violet-500/30",
};

function formatAmount(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1_000)}K`;
  return `$${n}`;
}

export function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const accentColor = CATEGORY_HEX[project.category];

  return (
    <button
      onClick={onClick}
      className="card-hover rounded-xl border border-starknet-border bg-starknet-card p-4 flex flex-col gap-3 text-left w-full cursor-pointer transition-all hover:border-slate-600"
      style={{ boxShadow: `0 0 0 1px ${accentColor}08` }}
    >
      {/* Header row: name + category badges */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-100 text-sm leading-tight flex-1 min-w-0">
          {project.name}
        </h3>
        <div className="flex flex-wrap gap-1 shrink-0">
          <span className={`category-badge text-[10px] px-1.5 py-0.5 ${categoryBg[project.category] ?? ""}`}>
            {project.category}
          </span>
          {project.additionalCategories?.map((cat) => (
            <span key={cat} className={`category-badge text-[10px] px-1.5 py-0.5 ${categoryBg[cat] ?? ""}`}>
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      {project.description && (
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
          {project.description}
        </p>
      )}

      {/* Links row */}
      <div className="flex flex-wrap gap-1.5 text-xs">
        {project.xHandle && (
          <a
            href={`https://x.com/${project.xHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors border border-starknet-border"
          >
            <XIcon />
            <span className="text-[10px]">@{project.xHandle}</span>
          </a>
        )}
        {project.website && (
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors border border-starknet-border"
          >
            <GlobeIcon />
            <span className="text-[10px]">{new URL(project.website).hostname.replace("www.", "")}</span>
          </a>
        )}
      </div>

      {/* Footer: grant + TVL */}
      <div className="flex items-center gap-2 mt-auto flex-wrap">
        {project.grant && (
          <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${grantBg[project.grant.type]}`}>
            <GrantIcon />
            {project.grant.type}
            {project.grant.amount ? ` · ${formatAmount(project.grant.amount)}` : ""}
          </span>
        )}
        {project.tvl && (
          <span className="text-[10px] text-slate-500 ml-auto">
            TVL: <span className="text-slate-300 font-medium">{project.tvl}</span>
          </span>
        )}
        <span className="text-[10px] text-slate-700 ml-auto flex items-center gap-0.5">
          Details <ChevronIcon />
        </span>
      </div>
    </button>
  );
}

function XIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function GrantIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
