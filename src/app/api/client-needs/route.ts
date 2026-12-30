import { NextResponse } from "next/server";
import { z } from "zod";
import { sendTransactionalEmail } from "@/lib/mailer";
import {
  checkRateLimit,
  escapeHtml,
  generateReference,
  getClientIp,
  readJsonBodyWithLimit,
  sanitizeText,
  verifySameOrigin,
} from "@/lib/security";
import { saveSubmission } from "@/lib/storage";

const clientNeedsSchema = z.object({
  fullName: z.string().trim().min(2, "Nom complet requis.").max(100),
  email: z.string().trim().email("Adresse email invalide."),
  company: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(30).optional(),
  serviceType: z.enum([
    "application_web",
    "transformation_digitale",
    "ia_automatisation",
    "audit_securite",
    "rd_prototype",
    "accompagnement_sur_mesure",
  ]),
  budgetRange: z.enum([
    "moins_5k",
    "5k_15k",
    "15k_35k",
    "plus_35k",
    "a_definir",
  ]),
  timeline: z.enum(["urgent_1m", "court_1_3m", "moyen_3_6m", "flexible"]),
  priorities: z.array(z.string().max(80)).min(1, "Sélectionnez au moins un objectif.").max(6),
  description: z
    .string()
    .trim()
    .min(20, "Décrivez votre besoin en au moins 20 caractères.")
    .max(3000),
  website: z.string().max(100).optional(), // honeypot
});

const SERVICE_LABELS: Record<string, string> = {
  application_web: "Application Web / SaaS sur mesure",
  transformation_digitale: "Transformation digitale & refonte SI",
  ia_automatisation: "IA appliquée & automatisation métier",
  audit_securite: "Audit performance, architecture & sécurité",
  rd_prototype: "Expérimentation / Prototype R&D",
  accompagnement_sur_mesure: "Conseil & accompagnement technique",
};

const BUDGET_LABELS: Record<string, string> = {
  moins_5k: "< 5 000 €",
  "5k_15k": "5 000 € – 15 000 €",
  "15k_35k": "15 000 € – 35 000 €",
  plus_35k: "> 35 000 €",
  a_definir: "À estimer ensemble",
};

const TIMELINE_LABELS: Record<string, string> = {
  urgent_1m: "Urgent (< 1 mois)",
  court_1_3m: "Court terme (1 à 3 mois)",
  moyen_3_6m: "Moyen terme (3 à 6 mois)",
  flexible: "Calendrier flexible",
};

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  const ip = getClientIp(request);
  const rate = checkRateLimit(`client-needs:${ip}`, 6, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de demandes envoyées. Merci de réessayer dans une minute." },
      { status: 429 }
    );
  }

  const bodyResult = await readJsonBodyWithLimit(request, 32_768);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }
  const body = bodyResult.data;

  const parsed = clientNeedsSchema.safeParse(body);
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

  const data = parsed.data;
  const reference = generateReference("PRJ");

  // Automatic qualification logic
  const complexityScore =
    (data.priorities.length >= 3 ? 2 : 1) +
    (data.budgetRange === "15k_35k" || data.budgetRange === "plus_35k" ? 2 : 1) +
    (data.serviceType === "transformation_digitale" || data.serviceType === "ia_automatisation"
      ? 2
      : 1);

  const qualification = {
    complexity:
      complexityScore >= 5
        ? "Projet structurant (Cadrage + Sprints itératifs)"
        : complexityScore >= 4
          ? "Projet intermédiaire (Livraison incrémentale)"
          : "Mission ciblée (Démarrage rapide)",
    responseSla: data.timeline === "urgent_1m" ? "Sous 24 h ouvrées" : "Sous 48 h ouvrées",
    recommendedFirstStep:
      "Atelier de cadrage gratuit de 30 minutes (visio ou présentiel) pour valider l'architecture, le planning et le chiffrage détaillé.",
  };

  await saveSubmission({
    reference,
    type: "client-need",
    createdAt: new Date().toISOString(),
    payload: {
      fullName: sanitizeText(data.fullName, 100),
      email: data.email,
      company: data.company ? sanitizeText(data.company, 120) : undefined,
      serviceType: data.serviceType,
      budgetRange: data.budgetRange,
      timeline: data.timeline,
      priorities: data.priorities,
      description: sanitizeText(data.description, 3000),
      qualification,
    },
  });

  const safeName = escapeHtml(data.fullName);
  const emailHtml = `<!DOCTYPE html><html lang="fr"><body style="font-family:sans-serif;color:#0f172a;padding:20px;background:#f8fafc;">
    <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:24px;">
      <h2 style="margin-top:0;color:#0f172a;">Accusé de réception — Demande projet ${escapeHtml(reference)}</h2>
      <p>Bonjour <strong>${safeName}</strong>,</p>
      <p>Votre expression de besoin a bien été enregistrée par <strong>TECHUNIV</strong>.</p>
      <ul>
        <li><strong>Type de besoin :</strong> ${escapeHtml(SERVICE_LABELS[data.serviceType])}</li>
        <li><strong>Budget estimé :</strong> ${escapeHtml(BUDGET_LABELS[data.budgetRange])}</li>
        <li><strong>Horizon souhaité :</strong> ${escapeHtml(TIMELINE_LABELS[data.timeline])}</li>
        <li><strong>Priorités :</strong> ${escapeHtml(data.priorities.join(", "))}</li>
      </ul>
      <p><strong>Prochaine étape :</strong> ${escapeHtml(qualification.recommendedFirstStep)} (${escapeHtml(qualification.responseSla)}).</p>
    </div>
  </body></html>`;

  const emailDelivery = await sendTransactionalEmail({
    to: data.email,
    subject: `[TECHUNIV] Votre demande de projet ${reference} est enregistrée`,
    html: emailHtml,
    text: `Bonjour ${data.fullName}, votre demande TECHUNIV (${reference}) est bien enregistrée. Réponse prévue : ${qualification.responseSla}.`,
    replyTo: process.env.TECHUNIV_CONTACT_EMAIL || undefined,
  });

  return NextResponse.json(
    {
      reference,
      qualification,
      summary: {
        serviceLabel: SERVICE_LABELS[data.serviceType],
        budgetLabel: BUDGET_LABELS[data.budgetRange],
        timelineLabel: TIMELINE_LABELS[data.timeline],
        priorities: data.priorities,
      },
      emailDelivery,
    },
    { status: 201 }
  );
}
