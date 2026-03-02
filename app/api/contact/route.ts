import { NextRequest, NextResponse } from "next/server";
import { appendToSheet } from "@/lib/googleSheets";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, location, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const created_at = new Date().toISOString();
    const source = "organic_contact";

    await appendToSheet("Organic – Website Contact", [
      created_at,
      source,
      name,
      email,
      phone || "",
      location || "",
      message,
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/contact] Error:", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
