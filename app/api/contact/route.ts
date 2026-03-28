import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/contact-schema";

/**
 * Validates lead payloads server-side. Replace the body with CRM/email integration.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(json);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.message ?? "validation";
    return NextResponse.json({ ok: false, error: field }, { status: 400 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
