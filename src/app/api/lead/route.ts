import { NextRequest, NextResponse } from "next/server";
import { forwardWebhookEvent } from "@/lib/persistence";
import {
  checkRateLimit,
  parseBoundedJson,
  stripHtmlAndControl,
} from "@/lib/security";

interface LeadPayload {
  brandName?: unknown;
  name?: unknown;
  email?: unknown;
  contact?: unknown;
  designation?: unknown;
  notes?: unknown;
  auto_id?: unknown;
  zone?: unknown;
}

export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();

  if (!checkRateLimit(request, "lead", 15, 60_000)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please wait a moment.",
        recorded_at: recordedAt,
      },
      { status: 429 }
    );
  }

  const parsed = await parseBoundedJson<LeadPayload>(request, 4096);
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

  const brandName = stripHtmlAndControl(parsed.data.brandName, 80);
  const name = stripHtmlAndControl(parsed.data.name, 80);
  const email = stripHtmlAndControl(
    parsed.data.email ?? parsed.data.contact,
    100
  );
  const designation = stripHtmlAndControl(parsed.data.designation, 80);
  const notes = stripHtmlAndControl(parsed.data.notes, 240) || null;

  if (!brandName || !name || !email || !designation) {
    return NextResponse.json(
      {
        ok: false,
        error: "Company Name, Name, Email id, and Designation are required.",
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a valid Email ID.",
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }

  const autoId = stripHtmlAndControl(parsed.data.auto_id, 24) || null;
  const zone = stripHtmlAndControl(parsed.data.zone, 32) || null;

  const payload = {
    brandName,
    name,
    email,
    designation,
    notes,
    auto_id: autoId,
    zone,
    recorded_at: recordedAt,
  };

  console.info("[SAMNE_B2B_LEAD]", payload);
  await forwardWebhookEvent("lead", payload);

  return NextResponse.json(
    {
      ok: true,
      recorded_at: recordedAt,
      message: "Media kit request logged. Samne team will reach out shortly.",
    },
    { status: 201 }
  );
}
