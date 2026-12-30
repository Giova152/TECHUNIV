import { NextResponse } from "next/server";
import { z } from "zod";
import { sendTransactionalEmail } from "@/lib/mailer";
import {
  checkRateLimit,
  generateReference,
  getClientIp,
  readJsonBodyWithLimit,
  sanitizeText,
  verifySameOrigin,
} from "@/lib/security";
import { saveSubmission } from "@/lib/storage";
import {
  buildTrainingEmailContent,
  generateTrainingMaquettes,
  type TrainingRequestInput,
} from "@/lib/training-engine";

const elearningSchema = z.object({
  fullName: z.string().trim().min(2, "Veuillez saisir votre nom complet.").max(100),
  email: z.string().trim().email("Veuillez saisir une adresse email valide."),
  phone: z.string().trim().max(30).optional(),
  domain: z.enum([
    "fullstack",
    "ia_data",
    "cloud_devops",
    "cybersecurite",
    "transformation_digitale",
  ]),
  format: z.enum(["presentiel", "en_ligne", "hybride"]),
  level: z.enum(["debutant", "intermediaire", "avance"]),
  perspectives: z
    .array(
      z.enum([
        "acquisition_competences",
        "insertion_professionnelle",
        "reconversion_professionnelle",
        "activite_independante",
        "perfectionnement_professionnel",
      ])
    )
    .min(1, "Sélectionnez au moins une perspective après la formation.")
    .max(5),
  availabilityNotes: z.string().trim().max(600).optional(),
  website: z.string().max(100).optional(), // honeypot
});

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  const ip = getClientIp(request);
  const rate = checkRateLimit(`elearning:${ip}`, 8, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de demandes envoyées. Merci de réessayer dans une minute." },
      { status: 429 }
    );
  }

  const bodyResult = await readJsonBodyWithLimit(request, 24_576);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }
  const body = bodyResult.data;

  const parsed = elearningSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Formulaire incomplet.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, reference: "IGNORED" }, { status: 201 });
  }

  const input: TrainingRequestInput = {
    fullName: sanitizeText(parsed.data.fullName, 100),
    email: parsed.data.email,
    phone: parsed.data.phone ? sanitizeText(parsed.data.phone, 30) : undefined,
    domain: parsed.data.domain,
    format: parsed.data.format,
    level: parsed.data.level,
    perspectives: parsed.data.perspectives,
    availabilityNotes: parsed.data.availabilityNotes
      ? sanitizeText(parsed.data.availabilityNotes, 600)
      : undefined,
  };

  const reference = generateReference("FRM");
  const maquettes = generateTrainingMaquettes(input);
  const emailContent = buildTrainingEmailContent(input, maquettes, reference);

  await saveSubmission({
    reference,
    type: "elearning",
    createdAt: new Date().toISOString(),
    payload: {
      ...input,
      maquetteCodes: maquettes.map((m) => m.code),
    },
  });

  const emailDelivery = await sendTransactionalEmail({
    to: input.email,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
    replyTo: process.env.TECHUNIV_CONTACT_EMAIL || undefined,
  });

  return NextResponse.json(
    {
      reference,
      maquettes,
      emailDelivery,
      emailPreview: {
        to: input.email,
        subject: emailContent.subject,
        html: emailContent.html,
      },
    },
    { status: 201 }
  );
}
