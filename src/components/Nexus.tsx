"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Mic, MicOff, Send, X } from "lucide-react";
import { copy } from "@/data/copy";
import { links, PHONE, type Lang } from "@/data/site";

type Message = { role: "user" | "assistant"; content: string; contact?: boolean };
type Recognition = {
  lang: string;
  onresult: (e: { results: { transcript: string }[][] }) => void;
  onerror: () => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
};

const SHORTCUTS: Record<string, string> = {
  "/projects": "Show me his projects",
  "/skills": "What is his tech stack?",
  "/experience": "Tell me about his experience",
  "/gaming": "Tell me about Mr. Flexy",
  "/contact": "How can I contact Sithija?",
};

const CONTACT = /contact|hire|email|whatsapp|phone|freelance|සම්බන්ධ|連絡|採用|メール/i;

/** Renders **bold** and bare links in assistant replies. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|https?:\/\/[^\s)]+)/g).map((part, i) =>
        part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong>
        : part.startsWith("http") ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part.replace(/^https?:\/\/(www\.)?/, "")}</a>
        : part
      )}
    </>
  );
}

export function Nexus({ lang }: { lang: Lang }) {
  const t = copy[lang].chat;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: t.hello }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages, busy, open]);
  useEffect(() => { if (open) field.current?.focus(); }, [open]);

  function close() {
    recognition.current?.stop();
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  }

  function voice() {
    if (listening) return recognition.current?.stop();
    const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
    const Speech = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Speech) return setMessages((m) => [...m, { role: "assistant", content: t.noVoice }]);
    const r = new Speech();
    r.lang = lang === "ja" ? "ja-JP" : "en-US";
    r.onresult = (e) => setInput(e.results[0][0].transcript);
    r.onerror = r.onend = () => setListening(false);
    recognition.current = r;
    r.start();
    setListening(true);
  }

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const history = messages.slice(1).slice(-10).map(({ role, content }) => ({ role, content }));
    setMessages((m) => [...m, { role: "user", content: question }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...history, { role: "user", content: SHORTCUTS[question] ?? question }] }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.text, contact: CONTACT.test(`${question} ${data.text}`) }]);
      if (data.action) document.getElementById(data.action)?.scrollIntoView({ block: "start" });
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: t.failed }]);
    } finally {
      setBusy(false);
    }
  }

  const hints = input.startsWith("/") ? Object.keys(SHORTCUTS).filter((s) => s.startsWith(input)) : messages.length === 1 ? t.suggestions : [];

  if (!open)
    return (
      <button ref={opener} type="button" className="nexus-open" onClick={() => setOpen(true)}>
        <MessageCircle size={20} aria-hidden="true" /> <span>{t.open}</span>
      </button>
    );

  return (
    <div className="nexus" role="dialog" aria-label={t.title} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="nexus-head">
        <p><strong>{t.title}</strong> {t.sub}</p>
        <button type="button" onClick={close} aria-label={t.close}><X size={20} /></button>
      </div>
      <div className="nexus-log" ref={log} aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className="msg" data-role={m.role}>
            <Rich text={m.content} />
            {m.contact && (
              <p className="msg-links">
                <a href={links.email}>Email</a>
                <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={`tel:${PHONE}`}>{t.call}</a>
              </p>
            )}
          </div>
        ))}
        {busy && <div className="msg" data-role="assistant">{t.thinking}…</div>}
      </div>
      {hints.length > 0 && (
        <div className="nexus-hints">
          {hints.map((h) => <button type="button" key={h} onClick={() => send(h)}>{h}</button>)}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} maxLength={500} />
        <button type="button" onClick={voice} aria-label={listening ? t.stop : t.voice} aria-pressed={listening}>{listening ? <MicOff size={18} /> : <Mic size={18} />}</button>
        <button type="submit" disabled={!input.trim() || busy} aria-label={t.send}><Send size={18} /></button>
      </form>
    </div>
  );
}
