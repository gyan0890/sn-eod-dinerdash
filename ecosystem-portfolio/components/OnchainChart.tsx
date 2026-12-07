"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface MonthPoint {
  month: string;
  txCount: number;
  capped: boolean;
}

interface OnchainResponse {
  totalActivityCount?: number;
  deployDate?: string;
  data: MonthPoint[];
  error?: string;
}

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-black/30 border border-starknet-border rounded-lg px-3 py-2">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-sm font-semibold text-slate-100">{value}</div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const point: MonthPoint = payload[0].payload;
  return (
    <div className="rounded-lg border border-starknet-border bg-slate-900 px-3 py-2 text-xs text-slate-300 shadow-lg">
      <div className="font-medium text-slate-100">20{label}</div>
      <div>
        {point.capped ? "100+ interactions" : `${point.txCount} interactions`}
      </div>
    </div>
  );
}

export function OnchainChart({
  address,
  accentColor,
}: {
  address: string;
  accentColor: string;
}) {
  const [state, setState] = useState<{
    loading: boolean;
    data: OnchainResponse | null;
  }>({ loading: true, data: null });

  useEffect(() => {
    setState({ loading: true, data: null });
    fetch(`/api/onchain/${address}`)
      .then((r) => r.json())
      .then((d) => setState({ loading: false, data: d }))
      .catch(() => setState({ loading: false, data: null }));
  }, [address]);

  if (state.loading) {
    return (
      <div className="rounded-xl border border-starknet-border bg-black/20 p-6 flex items-center justify-center h-32">
        <div className="text-xs text-slate-500 animate-pulse">
          Fetching on-chain data…
        </div>
      </div>
    );
  }

  const d = state.data;
  if (!d || d.error || !d.data?.length) {
    return (
      <div className="rounded-xl border border-starknet-border bg-black/20 p-4 text-xs text-slate-600 italic">
        {d?.error ? "Could not load on-chain data." : "No on-chain activity found."}
      </div>
    );
  }

  const chartData = d.data.map((p) => ({
    ...p,
    label: p.month.slice(2), // "24-01" from "2024-01"
  }));
  const hasCapped = d.data.some((p) => p.capped);
  const gradId = `grad-${address.slice(-6)}`;

  return (
    <div className="space-y-3">
      <div className="flex gap-3 flex-wrap">
        {d.totalActivityCount != null && (
          <StatCard
            label="Total interactions"
            value={fmt(d.totalActivityCount)}
          />
        )}
        {d.deployDate && (
          <StatCard
            label="Deployed"
            value={new Date(d.deployDate).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          />
        )}
      </div>

      <div className="rounded-xl border border-starknet-border bg-black/20 p-4">
        <div className="text-xs text-slate-500 mb-3">
          Monthly interactions (from contract deploy)
        </div>
        <ResponsiveContainer width="100%" height={150}>
          <AreaChart
            data={chartData}
            margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={accentColor} stopOpacity={0.35} />
                <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="label"
              tick={{ fill: "#64748b", fontSize: 9 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="txCount"
              stroke={accentColor}
              strokeWidth={2}
              fill={`url(#${gradId})`}
              dot={false}
              activeDot={{ r: 3, fill: accentColor }}
            />
          </AreaChart>
        </ResponsiveContainer>
        {hasCapped && (
          <p className="text-xs text-slate-600 mt-2">
            * High-activity months are sampled (100 txs/query). Shape shows
            relative trend.
          </p>
        )}
      </div>
    </div>
  );
}
