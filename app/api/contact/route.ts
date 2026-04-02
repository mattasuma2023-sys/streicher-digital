import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, business, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Streicher Digital Contact" <${process.env.SMTP_USER}>`,
      to: "info@streicherdigital.com",
      replyTo: email,
      subject: `New Enquiry from ${name}${business ? ` — ${business}` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nBusiness: ${business || "N/A"}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:sans-serif;max-width:580px;margin:0 auto;background:#0a0a0a;color:#f0f0f0;padding:32px;border:1px solid rgba(201,168,76,0.2)">
          <h2 style="color:#C9A84C;font-size:18px;margin-bottom:24px;letter-spacing:1px">New Enquiry — Streicher Digital</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:#888;font-size:12px;width:100px">Name</td><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px">${name}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:#888;font-size:12px">Email</td><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px"><a href="mailto:${email}" style="color:#C9A84C">${email}</a></td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:#888;font-size:12px">Business</td><td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px">${business || "—"}</td></tr>
          </table>
          <div style="margin-top:24px;padding:16px;background:rgba(255,255,255,0.03);border-left:2px solid #C9A84C">
            <p style="color:#888;font-size:11px;margin:0 0 8px;text-transform:uppercase;letter-spacing:1px">Message</p>
            <p style="font-size:13px;line-height:1.7;white-space:pre-wrap">${message}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
