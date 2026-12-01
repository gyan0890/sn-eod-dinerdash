"use client";

import { useEffect } from "react";
import { type Project, CATEGORY_HEX } from "@/data/projects";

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

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const accentColor = CATEGORY_HEX[project.category];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-starknet-border bg-starknet-card shadow-2xl"
        style={{ boxShadow: `0 0 0 1px ${accentColor}20, 0 25px 50px -12px rgba(0,0,0,0.6)` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-starknet-card border-b border-starknet-border p-5 flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-slate-100">{project.name}</h2>
            {project.description && (
              <p className="text-sm text-slate-400 mt-1 leading-relaxed">{project.description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-1.5 rounded-lg hover:bg-white/10 text-slate-500 hover:text-slate-200 transition-colors"
          >
            <XCloseIcon />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Links */}
          <div className="flex flex-wrap gap-2">
            {project.xHandle && (
              <a
                href={`https://x.com/${project.xHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs transition-colors border border-starknet-border"
              >
                <XIcon /> @{project.xHandle}
              </a>
            )}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs transition-colors border border-starknet-border"
              >
                <GlobeIcon /> {new URL(project.website).hostname.replace("www.", "")}
              </a>
            )}
          </div>

          {/* Grant info */}
          {project.grant && (
            <Section title="Grant">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm ${grantBg[project.grant.type]}`}>
                <span className="font-medium">{project.grant.type} Grant</span>
                {project.grant.amount && (
                  <span className="text-xs opacity-80">Approved: {formatAmount(project.grant.amount)}</span>
                )}
                {project.grant.status && (
                  <span className="text-xs opacity-60">{project.grant.status}</span>
                )}
              </div>
            </Section>
          )}

          {/* TVL */}
          {project.tvl && (
            <Section title="TVL / AUM">
              <div className="rounded-lg bg-black/30 border border-starknet-border px-4 py-3">
                <span className="text-slate-100 font-medium text-sm">{project.tvl}</span>
              </div>
            </Section>
          )}

          {/* Contract Addresses */}
          <Section title="Contract Addresses">
            {project.contractAddresses && project.contractAddresses.length > 0 ? (
              <div className="space-y-1.5">
                {project.contractAddresses.map((addr) => (
                  <div
                    key={addr}
                    className="font-mono text-xs bg-black/40 border border-starknet-border rounded-lg px-3 py-2 text-slate-400 break-all flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{addr}</span>
                    <a
                      href={`https://starkscan.co/contract/${addr}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-blue-500 hover:text-blue-400 transition-colors"
                    >
                      <ExternalIcon />
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-600 italic">No contract addresses on file yet.</p>
            )}
          </Section>

          {/* On-chain Activity placeholder */}
          <Section title="On-chain Activity">
            <div className="rounded-xl border border-starknet-border bg-black/20 p-6 flex flex-col items-center justify-center gap-2 text-center">
              <ActivityIcon />
              <p className="text-xs text-slate-500">
                On-chain activity chart coming soon.
              </p>
              <p className="text-xs text-slate-700">
                Will pull historical interaction data from DeFi Llama / Dune.
              </p>
            </div>
          </Section>

          {/* Notes placeholder */}
          <Section title="Latest Notes">
            <div className="rounded-xl border border-starknet-border bg-black/20 p-5 space-y-3">
              <NotePlaceholder label="Granola" />
              <NotePlaceholder label="Telegram" />
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
      {children}
    </div>
  );
}

function NotePlaceholder({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xs font-medium text-slate-600 w-20 shrink-0 pt-0.5">{label}</span>
      <span className="text-xs text-slate-700 italic">No notes synced yet.</span>
    </div>
  );
}

function XCloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function ActivityIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-700">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}
