import { NextRequest, NextResponse } from "next/server";

const BASE = "https://api.starkscan.co/v1/SN_MAIN";

async function ss(path: string, key: string) {
  const res = await fetch(`${BASE}/${path}`, {
    headers: { "X-Starkscan-Api-Key": key },
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`StarkScan ${res.status}: ${body.slice(0, 120)}`);
  }
  return res.json();
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  const { address } = await params;
  const key = process.env.STARKSCAN_API_KEY;
  if (!key) return NextResponse.json({ error: "Missing API key" }, { status: 500 });

  try {
    const [summary, status] = await Promise.all([
      ss(`address/${address}`, key),
      ss("status", key),
    ]);

    const deployBlock: number =
      summary.deploymentProvenance?.deployedAtBlock ??
      summary.deploymentProvenance?.deployedAtBlock ??
      0;
    const deployTimestamp = new Date(summary.createdOnIso).getTime();
    const currentBlock: number = status.headBlockNumber;
    const currentTimestamp = Date.now();

    // Linear interpolation: blocks per millisecond
    const blocksPerMs =
      deployBlock < currentBlock
        ? (currentBlock - deployBlock) / (currentTimestamp - deployTimestamp)
        : 0;

    function dateToBlock(d: Date): number {
      if (blocksPerMs === 0) return deployBlock;
      const estimated = deployBlock + Math.round((d.getTime() - deployTimestamp) * blocksPerMs);
      return Math.max(deployBlock, Math.min(currentBlock, estimated));
    }

    // Build monthly windows starting from deploy month, capped at 30 months
    const start = new Date(summary.createdOnIso);
    start.setDate(1);
    start.setHours(0, 0, 0, 0);

    const months: { label: string; from: number; to: number }[] = [];
    const now = new Date();
    let cur = new Date(start);

    while (cur <= now && months.length < 30) {
      const next = new Date(cur);
      next.setMonth(next.getMonth() + 1);
      const fromBlock = dateToBlock(cur);
      const toBlock = Math.min(dateToBlock(next) - 1, currentBlock);
      if (fromBlock < toBlock) {
        months.push({ label: cur.toISOString().slice(0, 7), from: fromBlock, to: toBlock });
      }
      cur = next;
    }

    // Fetch monthly tx counts in batches of 6 (parallel within each batch)
    const monthlyData: { month: string; txCount: number; capped: boolean }[] = [];
    const BATCH = 6;
    for (let i = 0; i < months.length; i += BATCH) {
      const batch = months.slice(i, i + BATCH);
      const batchResults = await Promise.all(
        batch.map(async (m) => {
          try {
            const data = await ss(
              `address/${address}/transactions?from_block=${m.from}&to_block=${m.to}&limit=100`,
              key
            );
            const count: number = data.items?.length ?? 0;
            const capped = count === 100 && !!data.nextCursor;
            return { month: m.label, txCount: count, capped };
          } catch {
            return { month: m.label, txCount: 0, capped: false };
          }
        })
      );
      monthlyData.push(...batchResults);
    }

    return NextResponse.json(
      {
        address,
        totalActivityCount: summary.totalActivityCount ?? null,
        deployDate: summary.createdOnIso ?? null,
        data: monthlyData,
      },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
