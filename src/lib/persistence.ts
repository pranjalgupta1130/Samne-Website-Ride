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
