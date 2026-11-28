"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Mail, X } from "lucide-react";
import { person } from "@/data/portfolio";
import { REQUEST_RESUME_EVENT } from "@/lib/events";

// There is no public résumé PDF. A visitor tells me the role and I send back a résumé
// tailored to it. The site is static, so the form composes an email in the visitor's own
// mail app (with a copy fallback) instead of posting anywhere.
type Fields = { name: string; email: string; company: string; role: string; link: string; note: string };
const EMPTY: Fields = { name: "", email: "", company: "", role: "", link: "", note: "" };

function compose(f: Fields) {
  const t = (v: string) => v.trim();
  const subject = `Résumé request: ${t(f.role)} at ${t(f.company)}`;
  const lines = ["Hi Rahul,", "", `I'd like your résumé for the ${t(f.role)} role at ${t(f.company)}.`];
  if (t(f.link)) lines.push(`Job description: ${t(f.link)}`);
  if (t(f.note)) lines.push("", t(f.note));
  lines.push("", t(f.name), t(f.email));
  return { subject, body: lines.join("\n") };
}

export function ResumeRequest() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<Fields>(EMPTY);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = () => {
      setSent(false);
      setOpen(true);
    };
    window.addEventListener(REQUEST_RESUME_EVENT, onOpen);
    return () => window.removeEventListener(REQUEST_RESUME_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => firstRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((x) => ({ ...x, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const { subject, body } = compose(f);
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  async function copy() {
    const { subject, body } = compose(f);
    try {
      await navigator.clipboard.writeText(`To: ${person.email}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked; the mail link still works */
    }
  }

  const input =
    "mt-1.5 w-full rounded-lg border border-line bg-void/70 px-3 py-2 text-[0.92rem] text-bright placeholder:text-muted/60 focus:border-sky focus:outline-none";
  const label = "block text-[0.8rem] text-muted";

  // Rendered only while open, so the server render and first client render agree.
  if (!open) return null;
  return createPortal(
    <AnimatePresence>
      {(
        <div className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            className="absolute inset-0 bg-void/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.18 }}
            className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-panel p-6 shadow-[0_0_80px_-20px_rgb(138_180_255/0.3)] sm:p-7"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded p-1 text-muted hover:text-phosphor"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-sky">Résumé on request</p>
            <h2 id="resume-title" className="mt-2 font-display text-2xl font-semibold tracking-[-0.01em] text-bright">
              Tell me the role, and I&apos;ll send a résumé written for it.
            </h2>
            <p className="mt-2 text-[0.92rem] text-muted">
              I tailor my résumé to each role, product, software or security, so I&apos;d rather send the version that
              fits than a generic PDF.
            </p>

            {sent ? (
              <div className="mt-6 rounded-xl border border-phosphor/30 bg-phosphor/[0.06] p-5">
                <p className="flex items-center gap-2 text-bright">
                  <Check className="h-4 w-4 text-phosphor" aria-hidden="true" /> Your mail app should have opened with the request.
                </p>
                <p className="mt-2 text-[0.88rem] text-muted">
                  If it didn&apos;t, copy the request and send it to{" "}
                  <a className="text-phosphor underline" href={`mailto:${person.email}`}>
                    {person.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={copy}
                  className="mt-4 inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 font-mono text-[0.75rem] text-muted hover:border-phosphor hover:text-phosphor"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span aria-live="polite">{copied ? "Copied" : "Copy request"}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  Company
                  <input ref={firstRef} required value={f.company} onChange={set("company")} className={input} placeholder="Google" />
                </label>
                <label className={label}>
                  Role
                  <input required value={f.role} onChange={set("role")} className={input} placeholder="Associate Product Manager" />
                </label>
                <label className={`${label} sm:col-span-2`}>
                  Job description link <span className="text-muted/60">(optional)</span>
                  <input type="url" value={f.link} onChange={set("link")} className={input} placeholder="https://" />
                </label>
                <label className={label}>
                  Your name
                  <input required value={f.name} onChange={set("name")} className={input} autoComplete="name" />
                </label>
                <label className={label}>
                  Your email
                  <input required type="email" value={f.email} onChange={set("email")} className={input} autoComplete="email" />
                </label>
                <label className={`${label} sm:col-span-2`}>
                  Anything I should know <span className="text-muted/60">(optional)</span>
                  <textarea rows={3} value={f.note} onChange={set("note")} className={input} />
                </label>
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-bright px-4 py-2.5 text-[0.9rem] font-medium text-void transition-colors hover:bg-phosphor"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send request
                  </button>
                  <span className="text-[0.78rem] text-muted">Opens your mail app. Nothing is stored on this site.</span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
