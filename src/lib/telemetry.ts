export interface RideParams {
  autoId: string | null;
  zone: string | null;
  corridorLabel: string;
}

export function parseRideParams(
  rawAuto?: string | string[],
  rawZone?: string | string[]
): RideParams {
  const autoValue = Array.isArray(rawAuto) ? rawAuto[0] : rawAuto;
  const zoneValue = Array.isArray(rawZone) ? rawZone[0] : rawZone;

  const cleanAuto = (autoValue ?? "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .slice(0, 16);

  const cleanZone = (zoneValue ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 24);

  const autoId = cleanAuto ? cleanAuto.toUpperCase() : null;
  const zone = cleanZone || null;

  return {
    autoId,
    zone,
    corridorLabel: "Western Suburbs",
  };
}

export function formatIstTimestamp(date: Date = new Date()): string {
  const datePart = date.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timePart = date.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} • ${timePart.toUpperCase()} IST`;
}

export async function logScanEvent(params: {
  auto_id?: string | null;
  zone?: string | null;
}): Promise<void> {
  try {
    await fetch("/api/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(params.auto_id ? { auto_id: params.auto_id } : {}),
        ...(params.zone ? { zone: params.zone } : {}),
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}
