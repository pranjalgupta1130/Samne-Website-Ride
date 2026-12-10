import type { NextRequest } from "next/server";

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function checkRateLimit(
  request: NextRequest,
  bucket: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const ip = getClientIp(request);
  const key = `${bucket}:${ip}`;
  const now = Date.now();

  const existing = rateBuckets.get(key);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (existing.count >= maxRequests) {
    return false;
  }

  existing.count += 1;
  return true;
}

export async function parseBoundedJson<T>(
  request: NextRequest,
  maxBytes: number = 4096
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const rawText = await request.text();
    if (rawText.length > maxBytes) {
      return { ok: false, error: "Payload too large." };
    }
    if (!rawText.trim()) {
      return { ok: true, data: {} as T };
    }
    const parsed = JSON.parse(rawText) as T;
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "Invalid JSON object." };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, error: "Malformed JSON payload." };
  }
}

export function stripHtmlAndControl(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}
