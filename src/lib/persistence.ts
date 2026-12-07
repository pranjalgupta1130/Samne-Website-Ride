type EventKind = "scan" | "lead" | "note";

const ENV_MAP: Record<EventKind, string> = {
  scan: "SAMNE_SCAN_WEBHOOK_URL",
  lead: "SAMNE_LEAD_WEBHOOK_URL",
  note: "SAMNE_NOTE_WEBHOOK_URL",
};

/**
 * Forwards telemetry/lead/note events to a configured webhook URL
 * (per-route env var or fallback SAMNE_WEBHOOK_URL). Safe no-op when unconfigured.
 */
export async function forwardWebhookEvent(
  kind: EventKind,
  payload: Record<string, unknown>
): Promise<boolean> {
  const specificUrl = process.env[ENV_MAP[kind]];
  const sharedUrl = process.env.SAMNE_WEBHOOK_URL;
  const targetUrl = (specificUrl || sharedUrl || "").trim();

  if (!targetUrl) {
    return false;
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const secret = process.env.SAMNE_WEBHOOK_SECRET?.trim();
    if (secret) {
      headers.Authorization = `Bearer ${secret}`;
    }

    const res = await fetch(targetUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ event: kind, ...payload }),
      signal: AbortSignal.timeout(3000),
    });

    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Optionally reads the latest persisted rider note from SAMNE_NOTE_READ_URL
 * when configured. Returns null when unconfigured or on error/timeout.
 */
export async function fetchLatestPersistedNote(): Promise<{
  note: string;
  recorded_at: string;
} | null> {
  const readUrl = (process.env.SAMNE_NOTE_READ_URL || "").trim();
  if (!readUrl) {
    return null;
  }

  try {
    const headers: Record<string, string> = {};
    const secret = process.env.SAMNE_WEBHOOK_SECRET?.trim();
    if (secret) {
      headers.Authorization = `Bearer ${secret}`;
    }

    const res = await fetch(readUrl, {
      method: "GET",
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return null;

    const data = (await res.json()) as { note?: unknown; recorded_at?: unknown };
    if (typeof data.note === "string" && data.note.trim()) {
      return {
        note: data.note.trim().slice(0, 90),
        recorded_at:
          typeof data.recorded_at === "string" && data.recorded_at.trim()
            ? data.recorded_at
            : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}
