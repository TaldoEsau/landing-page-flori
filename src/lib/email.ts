import { createElement } from "react";
import { Resend } from "resend";
import { ContactLead } from "@/emails/ContactLead";

/**
 * Cliente de e-mail isolado (research D6). Trocar de provedor (ex.: Nodemailer
 * SMTP) afeta apenas este arquivo — o Route Handler permanece igual.
 */
export interface LeadEmailParams {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  interestId?: string;
  businessName: string;
}

export async function sendContactLead(params: LeadEmailParams): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM || "Contato do site <onboarding@resend.dev>";

  if (!apiKey || !to) {
    throw new Error("Envio de e-mail não configurado (defina RESEND_API_KEY e CONTACT_TO).");
  }

  const resend = new Resend(apiKey);
  const subjectSuffix = params.interestId ? ` — interesse: ${params.interestId}` : "";
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: params.email || undefined,
    subject: `Novo contato pelo site — ${params.name}${subjectSuffix}`,
    react: createElement(ContactLead, params),
  });

  if (error) {
    throw new Error(error.message ?? "Falha no provedor de e-mail");
  }
}
