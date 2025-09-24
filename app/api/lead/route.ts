import { NextResponse } from "next/server"

type LeadPayload = {
  email: string
  timestamp: string
  userAgent?: string | null
  ip?: string | null
}

export async function POST(req: Request) {
  try {
    const { email } = (await req.json()) as { email?: string }
    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    const ua = req.headers.get("user-agent")
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null

    const payload: LeadPayload = {
      email: email.trim(),
      timestamp: new Date().toISOString(),
      userAgent: ua,
      ip: ip,
    }

    // 1) Forward to Google Sheets webhook if configured
    // Create a Google Apps Script Web App that appends to a Sheet and paste the URL into
    // the GOOGLE_SHEETS_WEBHOOK_URL environment variable in v0 Project Settings.
    const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      } catch (err) {
        // Non-fatal: continue to Blob fallback
        console.log("[v0] Sheets webhook failed, falling back to Blob")
      }
    }

    // 2) Persist to Vercel Blob as a safety net (one file per lead)
    // Requires the Blob integration to be connected in v0 (adds env automatically).
    try {
      const { put } = await import("@vercel/blob")
      const keySafeEmail = email.replace(/[^a-z0-9]/gi, "_").toLowerCase()
      const key = `leads/${new Date().toISOString().replace(/[:.]/g, "-")}-${keySafeEmail}.json`

      await put(key, JSON.stringify(payload, null, 2), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
      })
    } catch (err) {
      // If Blob isn't connected, we just skip. Lead was still posted to webhook if configured.
      console.log("[v0] Blob not available or failed to write, skipping.")
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
