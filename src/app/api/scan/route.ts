import { NextRequest, NextResponse } from "next/server";
import { forwardWebhookEvent } from "@/lib/persistence";

interface ScanPayload {
  auto_id?: string | null;
  zone?: string | null;
  timestamp?: string;
}

export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();

  try {
    const body = (await request.json().catch(() => ({}))) as ScanPayload;
    const autoId =
      typeof body.auto_id === "string" && body.auto_id.trim()
        ? body.auto_id.trim().slice(0, 24)
        : null;
    const zone =
      typeof body.zone === "string" && body.zone.trim()
        ? body.zone.trim().slice(0, 32)
        : null;
    const clientTimestamp =
      typeof body.timestamp === "string" && body.timestamp.trim()
        ? body.timestamp
        : recordedAt;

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
  } catch {
    return NextResponse.json(
      {
        ok: true,
        auto_id: null,
        zone: null,
        recorded_at: recordedAt,
      },
      { status: 200 }
    );
  }
}
