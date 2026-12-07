import { NextRequest, NextResponse } from "next/server";
import {
  fetchLatestPersistedNote,
  forwardWebhookEvent,
} from "@/lib/persistence";

export const dynamic = "force-dynamic";

const FALLBACK_NOTES = [
  "Hope your driver takes the breezy lane and your chai is waiting.",
  "You're doing better than Mumbai traffic today. Keep going.",
  "Window seat breeze + zero surge = small wins. Have a good one!",
];

const BLOCKED_WORDS = [
  "fuck",
  "shit",
  "bitch",
  "asshole",
  "bastard",
  "chutiya",
  "madarchod",
  "behenchod",
];

// In-memory store for the active server instance; falls back to curated notes
const recentNotes: Array<{ text: string; recorded_at: string }> = [];

function sanitizeNote(raw: string): string {
  // Strip URLs/links and HTML angle brackets
  let clean = raw
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/www\.\S+/gi, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 90);

  for (const word of BLOCKED_WORDS) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    clean = clean.replace(regex, "***");
  }

  return clean.trim();
}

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

  try {
    const body = (await request.json()) as { note?: string };
    const rawNote = typeof body.note === "string" ? body.note : "";
    const sanitized = sanitizeNote(rawNote);

    if (!sanitized || sanitized.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please write a short note (2–90 characters) without links.",
          recorded_at: recordedAt,
        },
        { status: 400 }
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
        note: sanitized,
        recorded_at: recordedAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid note payload.",
        recorded_at: recordedAt,
      },
      { status: 400 }
    );
  }
}
