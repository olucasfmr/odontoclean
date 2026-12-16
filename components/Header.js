"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-white/90 px-2 pt-2 pb-2 backdrop-blur sm:px-4">
      <div className="flex h-14 gap-1.5">
        <a href="#inicio" className="flex shrink-0 items-center gap-2 rounded-xl bg-brand-soft/60 px-4 sm:w-56 lg:w-44 xl:w-56">
          <Image src="/logo/simbolo.png" alt="" width={380} height={340} className="h-7 w-auto" preload />
          <Image src="/logo/wordmark.png" alt="Odontoclean" width={670} height={90} className="h-3.5 w-auto" preload />
        </a>

        <nav aria-label="Principal" className="hidden flex-1 items-center justify-center gap-4 rounded-xl xl:gap-7 bg-brand-mist lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="flex h-11 items-center text-[13px] font-medium text-ink/80 transition-colors hover:text-brand">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex-1 lg:hidden" />

        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram da Odontoclean"
          className="hidden w-14 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-ink/80 transition-colors hover:text-brand sm:flex"
        >
          <InstagramIcon />
        </a>
        <a
          href={site.phone.url}
          aria-label={`Ligar para ${site.phone.display}`}
          className="hidden w-14 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-ink/80 transition-colors hover:text-brand sm:flex"
        >
          <PhoneIcon />
        </a>
        <a
          href={site.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center rounded-xl bg-brand-dark px-4 text-[13px] font-medium whitespace-nowrap text-white transition-colors hover:bg-brand sm:px-6"
        >
          Agendar<span className="hidden sm:inline">&nbsp;avaliação</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex w-14 items-center justify-center rounded-xl bg-brand-mist lg:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="mt-1.5 grid gap-1 rounded-xl bg-brand-mist p-3 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
