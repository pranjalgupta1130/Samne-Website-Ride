import { NextRequest, NextResponse } from "next/server";
import { forwardWebhookEvent } from "@/lib/persistence";

interface LeadPayload {
  brandName?: string;
  name?: string;
  contact?: string;
  fleetTier?: string;
  auto_id?: string | null;
  zone?: string | null;
}

export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();

  try {
    const body = (await request.json()) as LeadPayload;
    const brandName =
      typeof body.brandName === "string" ? body.brandName.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";

    if (!brandName || !name || !contact || contact.length < 3) {
      return NextResponse.json(
        {
          ok: false,
          error: "Brand Name, Person Name, and Phone / Email are required.",
          recorded_at: recordedAt,
        },
        { status: 400 }
      );
    }

    const autoId =
      typeof body.auto_id === "string" && body.auto_id.trim()
        ? body.auto_id.trim().slice(0, 24)
        : null;
    const zone =
      typeof body.zone === "string" && body.zone.trim()
        ? body.zone.trim().slice(0, 32)
        : null;

    const payload = {
      brandName,
      name,
      contact,
      fleetTier: body.fleetTier ?? "50",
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
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload.",
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }
}
