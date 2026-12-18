import { NextRequest, NextResponse } from "next/server";
import { forwardWebhookEvent } from "@/lib/persistence";
import {
  checkRateLimit,
  parseBoundedJson,
  stripHtmlAndControl,
} from "@/lib/security";

interface LeadPayload {
  brandName?: unknown;
  companyName?: unknown;
  name?: unknown;
  email?: unknown;
  contact?: unknown;
  designation?: unknown;
  notes?: unknown;
  auto_id?: unknown;
  zone?: unknown;
}

const EMAIL_COOLDOWN_MS = 5 * 60_000;
const recentEmailSubmissions = new Map<string, number>();

function isDuplicateEmailSubmission(email: string): boolean {
  const key = email.toLowerCase();
  const now = Date.now();
  const expiresAt = recentEmailSubmissions.get(key);
  if (expiresAt && now < expiresAt) {
    return true;
  }
  recentEmailSubmissions.set(key, now + EMAIL_COOLDOWN_MS);
  // Prune stale entries occasionally to keep memory bounded
  if (recentEmailSubmissions.size > 500) {
    for (const [k, exp] of recentEmailSubmissions) {
      if (now >= exp) recentEmailSubmissions.delete(k);
    }
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendMediaKitEmail(params: {
  to: string;
  name: string;
  brandName: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn(
      "[SAMNE_MEDIA_KIT_EMAIL_SKIPPED] RESEND_API_KEY is not configured; lead captured without automated email."
    );
    return { sent: false, reason: "missing_api_key" };
  }

  const from =
    process.env.MEDIA_KIT_FROM_EMAIL?.trim() || "Samne <onboarding@resend.dev>";
  const mediaKitUrl = process.env.MEDIA_KIT_URL?.trim();
  const subject =
    "Samne Media Kit & Pricing — Mumbai Auto-Rickshaw Network";

  const safeName = escapeHtml(params.name);
  const safeBrand = escapeHtml(params.brandName);
  const safeMediaKitUrl = mediaKitUrl ? escapeHtml(mediaKitUrl) : "";

  const kitLinkText = mediaKitUrl
    ? `Download / View Media Kit & Pricing:\n${mediaKitUrl}`
    : "Our team is attaching your tailored Media Kit & Pricing deck shortly (or reply directly to this email if you need immediate slot availability).";

  const kitLinkHtml = mediaKitUrl
    ? `<p style="margin:20px 0;"><a href="${safeMediaKitUrl}" style="display:inline-block;background:#FCD144;color:#0D0D0F;font-weight:700;text-decoration:none;padding:12px 20px;border-radius:8px;">View Samne Media Kit &amp; Pricing</a></p><p style="font-size:13px;color:#52525B;">Direct link: <a href="${safeMediaKitUrl}" style="color:#0D0D0F;">${safeMediaKitUrl}</a></p>`
    : `<p style="margin:16px 0;padding:12px 14px;background:#FBF8F1;border-left:3px solid #FCD144;color:#18181B;font-size:14px;">Our team is preparing your tailored Media Kit &amp; Pricing deck and will share the direct PDF link shortly. Simply reply to this email if you'd like immediate slot availability.</p>`;

  const text = [
    `Hi ${params.name},`,
    "",
    `Thank you for requesting the Samne Media Kit & Pricing for ${params.brandName}.`,
    "",
    "What Samne offers:",
    "- Eye-level, illuminated inside-cabin displays in Mumbai auto-rickshaws (Western Suburbs: Bandra, Khar, Santacruz, Andheri).",
    "- 12-15 minutes of uninterrupted commuter attention per ride.",
    "- Live tracking, geotagged photo verification, and QR scan engagement analytics.",
    "",
    kitLinkText,
    "",
    "Warm regards,",
    "Samne",
    "Mumbai, Maharashtra",
    "LinkedIn: https://www.linkedin.com/company/samne",
    "Reply to: pranjal@samne.in",
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F4F4F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18181B;">
    <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E4E4E7;border-radius:12px;overflow:hidden;">
      <div style="background:#0D0D0F;padding:20px 24px;border-bottom:3px solid #FCD144;">
        <p style="margin:0;font-size:18px;font-weight:700;color:#FCD144;letter-spacing:-0.01em;">Samne</p>
        <p style="margin:4px 0 0;font-size:12px;color:#A1A1AA;">Mumbai Auto-Rickshaw Attention Network</p>
      </div>
      <div style="padding:24px;line-height:1.6;font-size:15px;">
        <p style="margin:0 0 14px;">Hi ${safeName},</p>
        <p style="margin:0 0 14px;">Thank you for requesting the <strong>Samne Media Kit &amp; Pricing</strong> for <strong>${safeBrand}</strong>.</p>
        <p style="margin:0 0 10px;font-weight:600;">What Samne offers:</p>
        <ul style="margin:0 0 16px;padding-left:20px;color:#27272A;">
          <li>Eye-level, illuminated inside-cabin displays across Mumbai's Western Suburbs (Bandra, Khar, Santacruz, Andheri).</li>
          <li>12–15 minutes of uninterrupted commuter attention per ride.</li>
          <li>Live tracking, geotagged photo verification, and QR scan engagement analytics.</li>
        </ul>
        ${kitLinkHtml}
        <hr style="border:none;border-top:1px solid #E4E4E7;margin:22px 0 16px;" />
        <p style="margin:0;font-size:13px;color:#52525B;">
          <strong>Samne</strong> · Mumbai, Maharashtra<br />
          <a href="https://www.linkedin.com/company/samne" style="color:#0A66C2;text-decoration:none;">LinkedIn</a> · Reply to <a href="mailto:pranjal@samne.in" style="color:#18181B;">pranjal@samne.in</a>
        </p>
      </div>
    </div>
  </body>
</html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        reply_to: "pranjal@samne.in",
        subject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error(
        `[SAMNE_MEDIA_KIT_EMAIL_ERROR] status=${res.status}`,
        errorText.slice(0, 300)
      );
      return { sent: false, reason: "provider_error" };
    }

    return { sent: true };
  } catch (error) {
    console.error("[SAMNE_MEDIA_KIT_EMAIL_EXCEPTION]", error);
    return { sent: false, reason: "network_error" };
  }
}

async function appendLeadToGoogleSheet(payload: {
  recorded_at: string;
  company_name: string;
  name: string;
  email: string;
  designation: string;
  notes: string | null;
}): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return false;
  }

  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (secret) {
    headers["x-webhook-secret"] = secret;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        recorded_at: payload.recorded_at,
        company_name: payload.company_name,
        name: payload.name,
        email: payload.email,
        designation: payload.designation,
        notes: payload.notes ?? "",
        source: "samne_ride_media_kit",
        ...(secret ? { secret } : {}),
      }),
      signal: AbortSignal.timeout(15000),
    });

    const responseText = await res.text().catch(() => "");

    if (!res.ok) {
      console.error(
        `[SAMNE_GOOGLE_SHEETS_WEBHOOK_ERROR] status=${res.status}`,
        responseText.slice(0, 300)
      );
      return false;
    }

    let parsed: { ok?: unknown; error?: unknown } | null = null;
    try {
      parsed = JSON.parse(responseText) as { ok?: unknown; error?: unknown };
    } catch (parseError) {
      console.error(
        "[SAMNE_GOOGLE_SHEETS_WEBHOOK_INVALID_JSON]",
        parseError,
        responseText.slice(0, 300)
      );
      return false;
    }

    if (!parsed || parsed.ok !== true) {
      console.error(
        "[SAMNE_GOOGLE_SHEETS_WEBHOOK_REJECTED]",
        parsed?.error ?? responseText.slice(0, 300)
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("[SAMNE_GOOGLE_SHEETS_WEBHOOK_EXCEPTION]", error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();

  if (!checkRateLimit(request, "lead", 8, 60_000)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please wait a moment and try again.",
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

  const brandName = stripHtmlAndControl(
    parsed.data.companyName ?? parsed.data.brandName,
    80
  );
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

  if (isDuplicateEmailSubmission(email)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "A media kit was already sent to this email recently. Please check your inbox or wait a few minutes.",
        recorded_at: recordedAt,
      },
      { status: 429 }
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

  const [emailResult, sheetAppended] = await Promise.all([
    sendMediaKitEmail({
      to: email,
      name,
      brandName,
    }),
    appendLeadToGoogleSheet({
      recorded_at: recordedAt,
      company_name: brandName,
      name,
      email,
      designation,
      notes,
    }),
  ]);

  return NextResponse.json(
    {
      ok: true,
      emailSent: emailResult.sent,
      sheetAppended,
      recorded_at: recordedAt,
      message: emailResult.sent
        ? `Media kit sent to ${email}. Please check your inbox.`
        : "Media kit request logged. Samne team will email you shortly.",
    },
    { status: 201 }
  );
}
