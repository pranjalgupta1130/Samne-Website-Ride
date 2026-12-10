import { NextRequest, NextResponse } from "next/server";
import {
  fetchLatestPersistedNote,
  forwardWebhookEvent,
} from "@/lib/persistence";
import { isAppropriateNote, sanitizeRiderNote } from "@/lib/moderation";
import { checkRateLimit, parseBoundedJson } from "@/lib/security";

export const dynamic = "force-dynamic";

const FALLBACK_NOTES = [
  "Hope your driver takes the breezy lane and your chai is waiting.",
  "You're doing better than Mumbai traffic today. Keep going.",
  "Window seat breeze + zero surge = small wins. Have a good one!",
];

// In-memory store for the active server instance; falls back to curated notes
const recentNotes: Array<{ text: string; recorded_at: string }> = [];

export async function GET() {
  const recordedAt = new Date().toISOString();

  if (recentNotes.length > 0) {
    const latest = recentNotes[recentNotes.length - 1];
    return NextResponse.json(
      {
        ok: true,
        source: "live",
        note: latest.text,
        recorded_at: latest.recorded_at,
      },
      { status: 200 }
    );
  }

  const persisted = await fetchLatestPersistedNote();
  if (persisted) {
    return NextResponse.json(
      {
        ok: true,
        source: "live",
        note: persisted.note,
        recorded_at: persisted.recorded_at,
      },
      { status: 200 }
    );
  }

  const fallbackText =
    FALLBACK_NOTES[Math.floor(Date.now() / 60000) % FALLBACK_NOTES.length];

  return NextResponse.json(
    {
      ok: true,
      source: "fallback",
      note: fallbackText,
      recorded_at: recordedAt,
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();

  if (!checkRateLimit(request, "note", 15, 60_000)) {
    return NextResponse.json(
      {
        ok: false,
        accepted: false,
        error: "Too many requests. Please wait a moment.",
        recorded_at: recordedAt,
      },
      { status: 429 }
    );
  }

  const parsed = await parseBoundedJson<{ note?: unknown }>(request, 2048);
  if (!parsed.ok) {
    return NextResponse.json(
      {
        ok: false,
        accepted: false,
        error: parsed.error,
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }

  const rawNote = typeof parsed.data.note === "string" ? parsed.data.note : "";
  const sanitized = sanitizeRiderNote(rawNote);

  if (!sanitized || sanitized.length < 2) {
    return NextResponse.json(
      {
        ok: false,
        accepted: false,
        fallbackKept: true,
        error: "Please write a short note (2–90 characters).",
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }

  if (!isAppropriateNote(sanitized)) {
    // Do NOT overwrite recentNotes; keep previous appropriate note active
    return NextResponse.json(
      {
        ok: false,
        accepted: false,
        fallbackKept: true,
        error: "Let's keep notes friendly for the next passenger.",
        recorded_at: recordedAt,
      },
      { status: 422 }
    );
  }

  recentNotes.push({ text: sanitized, recorded_at: recordedAt });
  if (recentNotes.length > 50) {
    recentNotes.shift();
  }

  const payload = {
    note: sanitized,
    recorded_at: recordedAt,
  };

  console.info("[SAMNE_RIDER_NOTE]", payload);
  await forwardWebhookEvent("note", payload);

  return NextResponse.json(
    {
      ok: true,
      accepted: true,
      note: sanitized,
      recorded_at: recordedAt,
    },
    { status: 201 }
  );
}
