"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactSubmissionSchema, type ContactSubmission } from "@/lib/contact-schema";

type Status = "idle" | "submitting" | "success" | "error";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function Contato({
  whatsappHref,
  phone,
  privacyHref = "/privacidade",
  consentLabel,
}: {
  whatsappHref: string;
  phone?: string;
  privacyHref?: string;
  consentLabel?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactSubmission>({
    resolver: zodResolver(contactSubmissionSchema),
    defaultValues: { _hp: "" },
  });

  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const renderedAt = useRef<number>(Date.now());

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  // Turnstile opcional — só carrega se a site key estiver configurada.
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;
    const id = "cf-turnstile-script";
    if (!document.getElementById(id)) {
      const s = document.createElement("script");
      s.id = id;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      s.async = true;
      document.head.appendChild(s);
    }
    const interval = setInterval(() => {
      const w = window as unknown as { turnstile?: { render: (el: HTMLElement, o: object) => void } };
      if (w.turnstile && turnstileRef.current && !turnstileRef.current.dataset.rendered) {
        turnstileRef.current.dataset.rendered = "1";
        w.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (token: string) => setTurnstileToken(token),
        });
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  async function onSubmit(data: ContactSubmission) {
    setStatus("submitting");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, _t: renderedAt.current, turnstileToken }),
      });

      if (res.ok) {
        setStatus("success");
        reset();
        return;
      }

      const payload = await res.json().catch(() => ({}));
      if (res.status === 422 && payload.fields) {
        for (const [field, message] of Object.entries(payload.fields)) {
          setError(field as keyof ContactSubmission, { message: String(message) });
        }
        setStatus("idle");
        return;
      }
      setStatus("error");
      setErrorMsg(
        res.status === 429
          ? "Muitas tentativas em pouco tempo. Tente novamente em instantes."
          : "Não foi possível enviar agora. Fale com a gente pelo WhatsApp ou telefone — sua mensagem segue aqui.",
      );
    } catch {
      setStatus("error");
      setErrorMsg(
        "Falha de conexão. Fale com a gente pelo WhatsApp ou telefone — sua mensagem segue aqui.",
      );
    }
  }

  if (status === "success") {
    return (
      <Section id="contato">
        <Container className="max-w-xl text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-semibold">Mensagem enviada!</h2>
          <p className="mt-3 text-ink/70">
            Recebemos seu contato e responderemos em breve. Se preferir, fale agora pelo WhatsApp.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-on-brand"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </Container>
      </Section>
    );
  }

  return (
    <Section id="contato">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contato"
            title="Vamos conversar sobre suas flores"
            description="Conte o que você precisa — orçamento, data e ocasião. Respondemos rápido."
          />
          <div className="space-y-3 text-sm text-ink/70">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-ink">
              <MessageCircle className="h-4 w-4 text-brand" aria-hidden="true" /> WhatsApp
            </a>
            {phone ? (
              <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-ink">
                <Send className="h-4 w-4 text-brand" aria-hidden="true" /> {phone}
              </a>
            ) : null}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {/* Honeypot — escondido de usuários reais (anti-spam, FR-015). */}
          <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
            <label>
              Não preencha este campo
              <input type="text" tabIndex={-1} autoComplete="off" {...register("_hp")} />
            </label>
          </div>

          <Field label="Nome" error={errors.name?.message}>
            <input
              type="text"
              autoComplete="name"
              {...register("name")}
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-brand"
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="E-mail" error={errors.email?.message}>
              <input
                type="email"
                autoComplete="email"
                {...register("email")}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-brand"
              />
            </Field>
            <Field label="Telefone" hint="(opcional se informar e-mail)" error={errors.phone?.message}>
              <input
                type="tel"
                autoComplete="tel"
                {...register("phone")}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-brand"
              />
            </Field>
          </div>

          <Field label="Mensagem" error={errors.message?.message}>
            <textarea
              rows={5}
              {...register("message")}
              className="w-full resize-y rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-brand"
            />
          </Field>

          <div>
            <label className="flex items-start gap-3 text-sm text-ink/75">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 accent-[var(--brand-primary)]"
              />
              <span>
                {consentLabel ??
                  "Concordo com o uso dos meus dados para retorno deste contato, conforme a"}{" "}
                <a href={privacyHref} className="font-medium text-brand underline">
                  Política de Privacidade
                </a>
                .
              </span>
            </label>
            {errors.consent ? (
              <p className="mt-1 text-sm text-brand-accent">{errors.consent.message}</p>
            ) : null}
          </div>

          {TURNSTILE_SITE_KEY ? <div ref={turnstileRef} className="min-h-[65px]" /> : null}

          {status === "error" && errorMsg ? (
            <div className="flex items-start gap-2 rounded-xl bg-brand-accent/10 p-4 text-sm text-brand-accent">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{errorMsg}</p>
            </div>
          ) : null}

          <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
            <Send className="h-5 w-5" aria-hidden="true" />
            {status === "submitting" ? "Enviando..." : "Enviar mensagem"}
          </Button>
        </form>
      </Container>
    </Section>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline gap-2 text-sm font-medium">
        {label}
        {hint ? <span className="text-xs font-normal text-ink/50">{hint}</span> : null}
      </span>
      {children}
      {error ? <span className="mt-1 block text-sm text-brand-accent">{error}</span> : null}
    </label>
  );
}
