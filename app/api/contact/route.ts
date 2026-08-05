import { NextResponse } from "next/server";

const requiredFields = ["name", "company", "email"] as const;

function cleanValue(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 2000) : "";
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;

  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (cleanValue(raw.website)) {
    return NextResponse.json({ ok: true });
  }

  const payload = {
    name: cleanValue(raw.name),
    company: cleanValue(raw.company),
    industry: cleanValue(raw.industry),
    operationType: cleanValue(raw.operationType),
    lotSize: cleanValue(raw.lotSize),
    email: cleanValue(raw.email),
    phone: cleanValue(raw.phone),
    message: cleanValue(raw.message),
    source: "Dynatech Sur website",
    submittedAt: new Date().toISOString(),
  };

  if (requiredFields.some((field) => !payload[field])) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!/^\S+@\S+\.\S+$/.test(payload.email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Contact channel not configured" }, { status: 503 });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Contact delivery failed" }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "Contact delivery failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
