import nodemailer from "nodemailer";
import { stripHeaderInjection } from "./security";

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface EmailDeliveryResult {
  delivered: boolean;
  provider: "resend" | "smtp" | "preview";
  messageId?: string;
  note: string;
}

export async function sendTransactionalEmail(
  rawPayload: EmailPayload
): Promise<EmailDeliveryResult> {
  const payload: EmailPayload = {
    to: stripHeaderInjection(rawPayload.to),
    subject: stripHeaderInjection(rawPayload.subject),
    html: rawPayload.html,
    text: rawPayload.text,
    replyTo: rawPayload.replyTo
      ? stripHeaderInjection(rawPayload.replyTo)
      : undefined,
  };
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress =
    process.env.RESEND_FROM?.trim() ||
    process.env.SMTP_USER?.trim() ||
    "TECHUNIV <noreply@techuniv.fr>";

  // 1. Resend API (recommended on Vercel)
  if (resendApiKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [payload.to],
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
          ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as { id?: string };
        return {
          delivered: true,
          provider: "resend",
          messageId: data.id,
          note: `Email envoyé avec succès à ${payload.to} via Resend.`,
        };
      }
    } catch {
      // Fall through to SMTP or preview fallback
    }
  }

  // 2. Classic SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: fromAddress,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        replyTo: payload.replyTo,
      });

      return {
        delivered: true,
        provider: "smtp",
        messageId: info.messageId,
        note: `Email envoyé avec succès à ${payload.to} via SMTP.`,
      };
    } catch {
      // Fall through to documented preview mode
    }
  }

  // 3. Fallback when external SMTP/Resend credentials are not set in environment
  return {
    delivered: false,
    provider: "preview",
    note: `Votre dossier destiné à ${payload.to} a bien été généré. Consultez l'aperçu complet de votre email et de vos maquettes ci-dessous.`,
  };
}
