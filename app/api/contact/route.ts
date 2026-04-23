import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const product = String(body.product || "").trim();
    const quantity = String(body.quantity || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Име и телефон се задолжителни." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Внесете валидна email адреса." },
        { status: 400 }
      );
    }

    const hasSmtpConfig =
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS;

    if (hasSmtpConfig) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Прима Груп Веб" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
        replyTo: email || undefined,
        subject: `Ново барање за понуда${product ? ` — ${product}` : ""}`,
        html: `
          <h2>Ново барање од веб страницата</h2>
          <table style="border-collapse:collapse;width:100%">
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Име</td><td style="padding:8px;border:1px solid #ddd">${name}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Телефон</td><td style="padding:8px;border:1px solid #ddd"><a href="tel:${phone}">${phone}</a></td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Email</td><td style="padding:8px;border:1px solid #ddd">${email || "—"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Производ</td><td style="padding:8px;border:1px solid #ddd">${product || "—"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Количина</td><td style="padding:8px;border:1px solid #ddd">${quantity || "—"}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Порака</td><td style="padding:8px;border:1px solid #ddd">${message || "—"}</td></tr>
          </table>
        `,
      });
    } else {
      console.info("Contact form submission received without SMTP configuration.", {
        hasEmail: Boolean(email),
        hasProduct: Boolean(product),
        hasQuantity: Boolean(quantity),
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
