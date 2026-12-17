"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LiquidGlassSpotlightNavigation } from "@/components/ui/liquid-glass-spotlight-navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { nav, site } from "@/lib/site";
import { InstagramIcon } from "./shared";
import { Button } from "./ui/be-ui-button";

const sectionIds = nav.map((item) => item.href.slice(1));
const menuItems = nav.map(({ label, href, icon: Icon }) => ({ id: href.slice(1), label, href, icon: <Icon /> }));
// Sem refração: o cabeçalho é branco sólido, então não há imagem atrás da barra para distorcer.
const menuGlass = { tint: "var(--color-brand-dark)", distortion: 0 };

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { activeId, select } = useActiveSection(sectionIds);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-white/90 px-2 pt-2 pb-2 backdrop-blur sm:px-4 xl:bg-white xl:backdrop-blur-none">
      <div className="flex h-14 gap-1.5 big-text:gap-1">
        <a href="#inicio" className="flex min-w-0 items-center gap-2 rounded-xl bg-[#cbd9f8] px-4 max-[359px]:px-2.5 big-text:px-2 sm:w-56 sm:shrink-0 xl:w-44 2xl:w-56">
          <Image src="/logo/simbolo.png" alt="" width={380} height={340} className="h-7 w-auto shrink-0" preload />
          <Image src="/logo/wordmark.png" alt="Odontoclean" width={670} height={90} className="h-3.5 w-auto min-w-0 object-contain max-[359px]:h-3 big-text:hidden" preload />
        </a>

        <div className="hidden min-w-0 flex-1 xl:block">
          <LiquidGlassSpotlightNavigation
            items={menuItems}
            activeId={activeId}
            currentType="location"
            onNavigate={(item) => select(item.id)}
            label="Principal"
            align="fill"
            accent="var(--color-brand-soft)"
            beam="var(--color-brand-soft)"
            glass={menuGlass}
          />
        </div>
        <div className="flex-1 xl:hidden" />

        <Button
          href={site.instagram.url}
          external
          variant="secondary"
          size="icon"
          aria-label="Instagram da Odontoclean"
          className="hidden size-14 shrink-0 rounded-xl sm:flex"
        >
          <InstagramIcon />
        </Button>
        <Button
          href={site.phone.url}
          variant="secondary"
          size="icon"
          aria-label={`Ligar para ${site.phone.display}`}
          className="hidden size-14 shrink-0 rounded-xl sm:flex"
        >
          <PhoneIcon />
        </Button>
        <Button href={site.whatsapp.url} external className="shrink-0 rounded-xl px-4 text-[0.8125rem] whitespace-nowrap max-[359px]:px-3 big-text:px-2 sm:px-6">
          Agendar<span className="hidden sm:inline">&nbsp;avaliação</span>
        </Button>

        <Button
          ref={toggleRef}
          variant="secondary"
          size="icon"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="size-14 shrink-0 gap-2 rounded-xl text-[0.8125rem] big-text:w-11 sm:w-auto sm:px-4 xl:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
          <span className="hidden sm:inline">Menu</span>
        </Button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu" data-lenis-prevent className="absolute inset-x-2 top-full -mt-0.5 grid max-h-[calc(100dvh-5rem)] gap-1 overflow-y-auto origin-[calc(100%-1.75rem)_0] rounded-xl bg-brand-mist p-3 shadow-lg transition-[opacity,scale] duration-200 ease-out sm:inset-x-4 xl:hidden starting:scale-[0.97] starting:opacity-0 motion-reduce:starting:scale-100">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.id === activeId ? "location" : undefined}
              onClick={() => {
                select(item.id);
                setOpen(false);
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium [-webkit-tap-highlight-color:transparent] hover:bg-white active:bg-white aria-[current]:bg-brand-dark aria-[current]:text-white [&_svg]:size-5"
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
