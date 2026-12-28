"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { LandingCopy } from "@/content/landing";
import { CONTACT_EMAIL } from "@/content/landing/links";
import { FIELD_LIMITS, parseContact, type ContactField } from "@/lib/contact-parse";
import type { Lang } from "@/lib/langs";
import { track } from "@/lib/track";

type Status = "idle" | "sending" | "sent" | "failed";

interface Props {
  copy: LandingCopy["contact"]["form"];
  submit: string;
  lang: Lang;
}

const FIELDS = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "company", type: "text", autoComplete: "organization" },
  { name: "email", type: "email", autoComplete: "email" },
] as const;

/** Si el envio falla, lo dice y conserva lo escrito: los campos no se reinician. */
export function ContactForm({ copy, submit, lang }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<ContactField[]>([]);

  useEffect(() => {
    if (status === "sent" || status === "failed") messageRef.current?.focus();
  }, [status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const body = { ...Object.fromEntries(new FormData(event.currentTarget)), lang };
    const parsed = parseContact(body);
    if (parsed.kind === "invalid") {
      setInvalid(parsed.fields);
      formRef.current?.querySelector<HTMLElement>(`[name="${parsed.fields[0]}"]`)?.focus();
      return;
    }

    setInvalid([]);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`contact ${response.status}`);
      setStatus("sent");
      track("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <p ref={messageRef} className="form sent" role="status" tabIndex={-1}>
        {copy.sent}
      </p>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-busy={status === "sending"}>
      {FIELDS.map((field) => {
        const isInvalid = invalid.includes(field.name);
        return (
          <div key={field.name} className="field">
            <label htmlFor={`contact-${field.name}`}>{copy[field.name]}</label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={FIELD_LIMITS[field.name]}
              required
              readOnly={status === "sending"}
              aria-invalid={isInvalid}
              aria-describedby={isInvalid ? `contact-${field.name}-error` : undefined}
            />
            {isInvalid && (
              <p id={`contact-${field.name}-error`} className="error">
                {copy.errors[field.name]}
              </p>
            )}
          </div>
        );
      })}
      <div className="field">
        <label htmlFor="contact-assets">{copy.assets}</label>
        <textarea
          id="contact-assets"
          name="assets"
          rows={2}
          maxLength={FIELD_LIMITS.assets}
          readOnly={status === "sending"}
          aria-describedby="contact-assets-hint"
        />
        <p id="contact-assets-hint" className="hint">
          {copy.assetsHint}
        </p>
      </div>
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {status === "failed" && (
        <p ref={messageRef} className="failed" role="alert" tabIndex={-1}>
          {copy.failed} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      )}
      <button type="submit" className="button" disabled={status === "sending"}>
        {status === "sending" ? copy.sending : submit}
      </button>
      <p className="hint">{copy.privacy}</p>
    </form>
  );
}
