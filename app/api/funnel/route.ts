import { NextRequest, NextResponse } from "next/server";
import { appendToSheet } from "@/lib/googleSheets";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      storeUrl,
      monthlyRevenue,
      message,
      // UTM / ad tracking fields (sent by the form from URL params)
      utm_source,
      utm_campaign,
      utm_content,
      campaign,
      ad_set,
      ad_name,
    } = body;

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Name and email are required" },
        { status: 400 }
      );
    }

    const created_at = new Date().toISOString();

    // Column order must match the sheet headers exactly:
    // Date | Name | Email | Store URL | Revenue Range | Campaign | Ad Set | Ad Name
    // | UTM Source | UTM Campaign | UTM Content | Status | Call Booked | Closed | Deal Value
    await appendToSheet("Meta – Ecom Funnel", [
      created_at,
      name,
      email,
      storeUrl || "",
      monthlyRevenue || "",
      campaign || "",
      ad_set || "",
      ad_name || "",
      utm_source || "",
      utm_campaign || "",
      utm_content || "",
      // Status, Call Booked, Closed, Deal Value — filled manually in the sheet
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/funnel] Error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
