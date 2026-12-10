import { NextRequest, NextResponse } from "next/server";
import { forwardWebhookEvent } from "@/lib/persistence";
import {
  checkRateLimit,
  parseBoundedJson,
  stripHtmlAndControl,
} from "@/lib/security";

interface ScanPayload {
  auto_id?: unknown;
  zone?: unknown;
  timestamp?: unknown;
}

export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();

  if (!checkRateLimit(request, "scan", 30, 60_000)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many scan events.",
        recorded_at: recordedAt,
      },
      { status: 429 }
    );
  }

  const parsed = await parseBoundedJson<ScanPayload>(request, 2048);
  if (!parsed.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error,
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }

  const autoId = stripHtmlAndControl(parsed.data.auto_id, 24) || null;
  const zone = stripHtmlAndControl(parsed.data.zone, 32) || null;
  const clientTimestamp =
    stripHtmlAndControl(parsed.data.timestamp, 40) || recordedAt;

  const userAgent = request.headers.get("user-agent") ?? "unknown";

  const payload = {
    auto_id: autoId,
    zone,
    client_timestamp: clientTimestamp,
    recorded_at: recordedAt,
    ua: userAgent.slice(0, 80),
  };

  console.info("[SAMNE_SCAN]", payload);
  await forwardWebhookEvent("scan", payload);

  return NextResponse.json(
    {
      ok: true,
      auto_id: autoId,
      zone,
      recorded_at: recordedAt,
    },
    { status: 200 }
  );
}
