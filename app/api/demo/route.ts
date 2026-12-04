import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMaxRequests = 5;
const rateLimitByIp = new Map<string, { count: number; resetAt: number }>();
const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function takeRateLimit(ip: string, now = Date.now()) {
  if (rateLimitByIp.size > 1000) {
    for (const [key, entry] of rateLimitByIp) {
      if (entry.resetAt <= now) rateLimitByIp.delete(key);
    }
  }
  const current = rateLimitByIp.get(ip);
  if (!current || current.resetAt <= now) {
    rateLimitByIp.set(ip, { count: 1, resetAt: now + rateLimitWindowMs });
    return false;
  }
  if (current.count >= rateLimitMaxRequests) return true;
  current.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown';

  if (takeRateLimit(clientIp)) {
    return NextResponse.json(
      { error: 'Too many demo requests. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please submit valid form details.' }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: 'Please submit valid form details.' }, { status: 400 });
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const whatsappNumber = typeof body.whatsappNumber === 'string' ? body.whatsappNumber.trim() : '';
  const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
  const city = typeof body.city === 'string' ? body.city.trim() : '';
  const honeypot = typeof body.websiteConfirm === 'string' ? body.websiteConfirm.trim() : '';

  if (honeypot) {
    return NextResponse.json({ error: 'Please leave the verification field empty.' }, { status: 400 });
  }
  if (!fullName || !whatsappNumber || !businessName) {
    return NextResponse.json(
      { error: 'Full name, WhatsApp number, and restaurant or business name are required.' },
      { status: 400 }
    );
  }
  if (body.city !== undefined && typeof body.city !== 'string') {
    return NextResponse.json({ error: 'City must be entered as text.' }, { status: 400 });
  }
  if (fullName.length > 200 || businessName.length > 200 || city.length > 200) {
    return NextResponse.json({ error: 'Names and city must be 200 characters or fewer.' }, { status: 400 });
  }
  if (!/^\+\d{8,15}$/.test(whatsappNumber)) {
    return NextResponse.json(
      { error: 'Enter a valid WhatsApp number: + followed by 8–15 digits, with no spaces.' },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.SHEET_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.SHEET_WEBHOOK_SECRET?.trim();
  if (!webhookUrl || !webhookSecret) {
    console.error('Demo form webhook is not configured; set SHEET_WEBHOOK_URL and SHEET_WEBHOOK_SECRET.');
    return NextResponse.json(
      { error: 'Demo requests are temporarily unavailable. Please contact WePass to arrange your demo.' },
      { status: 503 }
    );
  }

  let endpoint: URL;
  try {
    endpoint = new URL(webhookUrl);
  } catch (error) {
    console.error('SHEET_WEBHOOK_URL is not a valid URL.', error);
    return NextResponse.json(
      { error: 'The demo request service is temporarily misconfigured. Please contact WePass.' },
      { status: 503 }
    );
  }
  if (
    endpoint.protocol !== 'https:' ||
    endpoint.hostname !== 'script.google.com' ||
    !/^\/macros\/s\/[^/]+\/exec\/?$/.test(endpoint.pathname)
  ) {
    console.error('SHEET_WEBHOOK_URL must be a deployed HTTPS Google Apps Script web app URL.');
    return NextResponse.json(
      { error: 'The demo request service is temporarily misconfigured. Please contact WePass.' },
      { status: 503 }
    );
  }

  const requestId = typeof body.requestId === 'string' && requestIdPattern.test(body.requestId)
    ? body.requestId
    : randomUUID();

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        formType: 'homepage_demo',
        apiSecret: webhookSecret,
        requestId,
        timestamp: new Date().toISOString(),
        fullName,
        whatsapp: whatsappNumber,
        business: businessName,
        city,
      }),
      cache: 'no-store',
      redirect: 'follow',
      signal: AbortSignal.timeout(15_000),
    });

    const responseText = await response.text();
    let result: unknown;
    try {
      result = JSON.parse(responseText);
    } catch (error) {
      console.error(`Google Sheets webhook returned invalid JSON (HTTP ${response.status}).`, error);
      return NextResponse.json(
        { error: 'We could not confirm the save to our Google Sheet. Please try again.' },
        { status: 502 }
      );
    }

    if (!response.ok || !isRecord(result) || result.success !== true) {
      console.error('Google Sheets webhook did not confirm the demo request.', {
        status: response.status,
        error: isRecord(result) && typeof result.error === 'string' ? result.error : undefined,
      });
      return NextResponse.json(
        { error: 'We could not save your request to our Google Sheet. Please try again or contact WePass.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Demo request could not be sent to the Google Sheets webhook.', error);
    const message =
      error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')
        ? 'Saving your request took too long. Please try again.'
        : 'We could not reach the demo request service. Check your connection and try again.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
