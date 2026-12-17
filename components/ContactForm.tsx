"use client";

import { useState, type FormEvent } from "react";
import { CONTACT, SITE } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write a few words about your needs (10+ characters).";
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("Please fix the highlighted fields.");
      const first = (["name", "email", "message"] as const).find((k) => next[k]);
      if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const subject = `Enquiry${service ? `: ${service}` : ""} from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nService: ${service || "Not specified"}\n\n${message}`;
    setStatus("Opening your email app. If nothing happens, email us directly at " + SITE.email + ".");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "cf-name-err" : undefined}
        />
        {errors.name && (
          <p className="err" id="cf-name-err">
            {errors.name}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "cf-email-err" : undefined}
        />
        {errors.email && (
          <p className="err" id="cf-email-err">
            {errors.email}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="cf-service">Service</label>
        <select id="cf-service" name="service" defaultValue="">
          <option value="">Select a service (optional)</option>
          {CONTACT.services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "cf-message-err" : undefined}
        />
        {errors.message && (
          <p className="err" id="cf-message-err">
            {errors.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary">
        Send message
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
