import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, business, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Streicher Digital Website" <${process.env.SMTP_USER}>`,
      to: "info@streicherdigital.com",
      replyTo: email,
      subject: `New Enquiry from ${name}${business ? ` — ${business}` : ""}`,
      html: `
        <div style="font-family: sans-serif; max-width: 560px; color: #333;">
          <h2 style="color: #C9A84C; margin-bottom: 24px;">New Project Enquiry</h2>
          <table style="width:100%; border-collapse: collapse;">
            <tr><td style="padding:8px 0; color:#888; font-size:12px; width:120px;">Name</td><td style="padding:8px 0;">${name}</td></tr>
            <tr><td style="padding:8px 0; color:#888; font-size:12px;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding:8px 0; color:#888; font-size:12px;">Phone</td><td style="padding:8px 0;">${phone}</td></tr>` : ""}
            ${business ? `<tr><td style="padding:8px 0; color:#888; font-size:12px;">Business</td><td style="padding:8px 0;">${business}</td></tr>` : ""}
          </table>
          <div style="margin-top:24px; padding:16px; background:#f9f9f9; border-left:3px solid #C9A84C;">
            <p style="margin:0; font-size:14px; color:#555; line-height:1.6;">${message.replace(/\n/g, "<br>")}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
