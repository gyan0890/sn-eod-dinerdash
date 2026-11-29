import { webhookCallback } from "grammy";
import { createBot } from "@/lib/bot";

export async function POST(req: Request) {
  const bot = createBot();
  const handler = webhookCallback(bot, "std/http");
  return handler(req);
}

// Health check
export async function GET() {
  return new Response(JSON.stringify({ ok: true, bot: "BunkerMode" }), {
    headers: { "Content-Type": "application/json" },
  });
}
