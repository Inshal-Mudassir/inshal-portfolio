import { NextResponse } from "next/server";
import { z } from "zod";

const recentRequests = new Map<string, number[]>();
const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(4000),
  website: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    const recent = (recentRequests.get(ip) || []).filter(time => now - time < 10 * 60 * 1000);
    if (recent.length >= 5) return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
    recent.push(now); recentRequests.set(ip, recent);
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ ok: true });
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;
    const from = process.env.CONTACT_FROM;
    if (!apiKey || !to || !from) {
      return NextResponse.json({ error: "The contact service is not configured yet. Please email hello@inshal.site directly." }, { status: 503 });
    }
    const { name, email, subject, message } = parsed.data;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\\n\\n${message}`
      })
    });
    if (!response.ok) return NextResponse.json({ error: "Email delivery failed. Please try again or email directly." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to process your message right now." }, { status: 500 });
  }
}