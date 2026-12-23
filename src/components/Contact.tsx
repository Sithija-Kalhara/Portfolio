"use client";

import { useState } from "react";
import { copy } from "@/data/copy";
import { contactLinks, EMAIL, links, type Lang } from "@/data/site";

const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mail" | "failed">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // Without EmailJS settings, hand the message to the visitor's own email app.
    if (!SERVICE || !TEMPLATE || !KEY) {
      window.location.href = `${links.email}?subject=${encodeURIComponent(`Message from ${f.name}`)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`;
      return setStatus("mail");
    }
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(SERVICE, TEMPLATE, { from_name: f.name, from_email: f.email, reply_to: f.email, message: f.message, to_email: EMAIL }, KEY);
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Contact form:", err);
      setStatus("failed");
    }
  }

  return (
    <section id="contact" className="section wrap">
      <h2>{t.title}</h2>
      <div className="contact">
        <form onSubmit={submit}>
          <p>{t.body}</p>
          <label>{t.name}<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>{t.email}<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          <label>{t.message}<textarea name="message" rows={6} required maxLength={5000} /></label>
          <button className="button" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>
          <p role="status" className="form-status">
            {status === "sent" && t.sent}
            {(status === "failed" || status === "mail") && <>{status === "mail" ? t.mail : t.failed} <a className="text-link" href={links.email}>{EMAIL}</a></>}
          </p>
        </form>
        <ul className="contact-links">
          {contactLinks.map((l) => (
            <li key={l.label}>
              <span>{l.label}</span>
              <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{l.handle}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
