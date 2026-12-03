"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "success" | "error";
type Errors = { name?: boolean; email?: boolean; message?: boolean };
const SPIN = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const QUESTIONS = {
  type: { label: "qType", opts: ["corporate", "ecommerce", "portfolio", "other"] },
  scope: { label: "qScope", opts: ["new", "redesign", "shopify", "maintenance"] },
  timeline: { label: "qTime", opts: ["asap", "month", "quarter", "flexible"] },
} as const;

function Spinner() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((n) => (n + 1) % SPIN.length), 90); return () => clearInterval(id); }, []);
  return <span aria-hidden>{SPIN[i]}</span>;
}

/** plain = simple "just say hi" form without the project questions (opened from the terminal's /contact). */
export default function ContactForm({ plain = false }: { plain?: boolean }) {
  const t = useTranslations("modal");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [mail, setMail] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f) as Record<string, string>;
    const local: Errors = {
      name: !body.name?.trim(),
      email: !EMAIL.test(body.email ?? ""),
      message: (body.message ?? "").trim().length < 10,
    };
    setErrors(local);
    if (Object.values(local).some(Boolean)) return;
    const answers = (["type", "scope", "timeline"] as const).filter((k) => body[k]).map((k) => `${t(QUESTIONS[k].label)}: ${body[k]}`).join("\n");
    // fallback when the API fails: a ready Gmail draft addressed TO ata (never to the visitor), opened in a new tab;
    // the visitor's name + email go into the body so the reply address is not lost
    const text = [answers, body.message, `— ${body.name} <${body.email}>`].filter(Boolean).join("\n\n");
    const subject = `${plain ? "İletişim" : "Proje"}: ${body.name}`;
    setMail(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`);
    if (body.website) return setStatus("success"); // honeypot: pretend it worked
    // static site: no API of our own. Web3Forms delivers the mail (its access key is public by design).
    if (!WEB3FORMS_KEY) return setStatus("error");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, from_name: body.name, name: body.name, email: body.email, replyto: body.email, message: text }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      setStatus(res.ok && data.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const field = (name: "name" | "email" | "message", i: number) => {
    const err = errors[name];
    const common = { id: `f-${name}`, name, "aria-invalid": err || undefined, "aria-describedby": err ? `e-${name}` : undefined, className: "input", "data-autofocus": name === "name" ? "" : undefined };
    return (
      <div className="m-field fld" style={{ "--i": i + 2 } as React.CSSProperties}>
        <label htmlFor={`f-${name}`} className="mono mb-1.5 block text-ash">{t(name)}</label>
        {name === "message"
          ? <textarea {...common} rows={3} required />
          : <input {...common} type={name === "email" ? "email" : "text"} autoComplete={name} required />}
        {err && (
          <p id={`e-${name}`} className="mt-2 flex items-center gap-2 text-sm">
            <span className="inline-block size-2 bg-signal" aria-hidden />
            {t(name === "name" ? "errName" : name === "email" ? "errEmail" : "errMessage")}
          </p>
        )}
      </div>
    );
  };

  // single-choice questions rendered as chips (native radios, so keyboard + form data work for free)
  const choice = (name: keyof typeof QUESTIONS, i: number) => (
    <fieldset className="m-field" style={{ "--i": i + 2 } as React.CSSProperties}>
      <legend className="mono mb-1.5 block text-ash">{t(QUESTIONS[name].label)} <span className="text-ash/60">· {t("optional")}</span></legend>
      <div className="flex flex-wrap gap-2">
        {QUESTIONS[name].opts.map((o) => (
          <label key={o} className="chip mono cursor-pointer rounded-sharp border border-line px-3 py-1 text-[0.75rem] text-ash transition-colors has-[:checked]:border-signal has-[:checked]:bg-signal/15 has-[:checked]:text-bone has-[:focus-visible]:border-signal">
            <input type="radio" name={name} value={t(`o.${o}`)} className="sr-only" />
            {t(`o.${o}`)}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="mt-5">
      <div className="fold" data-show={status !== "success" ? "" : undefined}>
        <div>
          <form onSubmit={submit} noValidate className="flex flex-col gap-4 pb-1">
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <div className="grid gap-4 sm:grid-cols-2">
              {field("name", 0)}
              {field("email", 1)}
            </div>
            {!plain && choice("type", 2)}
            {!plain && choice("scope", 3)}
            {!plain && choice("timeline", 4)}
            {field("message", 5)}
            <div className="fold" data-show={status === "error" ? "" : undefined} role="alert">
              <div>
                <p className="mb-3 flex items-center gap-2">
                  <span className="inline-block size-2 bg-signal" aria-hidden />{t("error")}
                </p>
                <a href={mail} target="_blank" rel="noopener noreferrer" className="icon-btn !w-auto px-4 mono">{t("mailto")}</a>
              </div>
            </div>
            <div className="m-field" style={{ "--i": 8 } as React.CSSProperties}>
              <button type="submit" className="btn w-full sm:w-auto" disabled={status === "sending"}>
                <span className="mono">{status === "sending" ? <><Spinner /> {t("sending")}</> : t("send")}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="fold" data-show={status === "success" ? "" : undefined} aria-live="polite">
        <div>
          <p className="mono py-4 text-bone"><span className="text-signal">&gt;</span> {t("sent")}<span className="caret" aria-hidden /></p>
        </div>
      </div>
    </div>
  );
}
