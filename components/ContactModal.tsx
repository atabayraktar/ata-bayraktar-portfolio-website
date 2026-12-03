"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import ContactForm from "./ContactForm";
import Modal from "./Modal";

export const CloseButton = ({ onClose, label }: { onClose: () => void; label: string }) => (
  <button type="button" onClick={onClose} aria-label={label} className="icon-btn absolute right-4 top-4 sm:right-6 sm:top-6">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
  </button>
);

/** Other components (the hero terminal) open this modal by dispatching one of these window events. */
export const OPEN_PROJECT = "ata:open-project";
export const OPEN_CONTACT = "ata:open-contact";

export default function ContactModal() {
  const t = useTranslations("modal");
  const tc = useTranslations("hero");
  const [open, setOpen] = useState(false);
  const [plain, setPlain] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const project = () => { setPlain(false); setOpen(true); };
    const contact = () => { setPlain(true); setOpen(true); };
    window.addEventListener(OPEN_PROJECT, project);
    window.addEventListener(OPEN_CONTACT, contact);
    return () => { window.removeEventListener(OPEN_PROJECT, project); window.removeEventListener(OPEN_CONTACT, contact); };
  }, []);

  return (
    <>
      <button type="button" className="btn w-full sm:w-auto" onClick={() => { setPlain(false); setOpen(true); }} aria-haspopup="dialog">
        {tc("cta")} <span className="arr" aria-hidden>-&gt;</span>
      </button>
      <Modal open={open} onClose={close} labelId="modal-title">
        <CloseButton onClose={close} label={t("close")} />
        <h2 id="modal-title" className="m-field pr-14 text-[1.125rem]"><span className="text-signal" aria-hidden>&gt; </span>{t(plain ? "contactTitle" : "title")}</h2>
        <p className="m-field mt-2 pr-14 text-ash" style={{ "--i": 1 } as React.CSSProperties}>{t(plain ? "contactIntro" : "intro")}</p>
        <ContactForm key={plain ? "plain" : "project"} plain={plain} />
      </Modal>
    </>
  );
}
