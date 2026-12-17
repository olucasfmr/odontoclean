import type { ReactNode } from "react";

// Dentro de um `group`, a seta desliza na direção em que aponta.
export function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="size-3.5 transition-[translate] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-none"
      aria-hidden="true"
    >
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InstagramIcon({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

const placeholderTones = {
  light: "bg-brand-mist text-brand-dark/75",
  gray: "bg-neutral-200 text-neutral-600",
};

interface PlaceholderProps {
  label: string;
  className?: string;
  tone?: keyof typeof placeholderTones;
}

// Bloco de imagem provisório: mostra o que deve entrar no lugar.
export function Placeholder({ label, className = "", tone = "light" }: PlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Imagem provisória: ${label}`}
      className={`flex items-center justify-center p-4 text-center text-xs font-medium tracking-wide uppercase ${placeholderTones[tone]} ${className}`}
    >
      {label}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-ink/40 px-2.5 py-1 text-xs font-medium tracking-wide uppercase">
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  tag: string;
  title: string;
  children?: ReactNode;
}

export function SectionHeading({ tag, title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <Tag>{tag}</Tag>
      <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 leading-relaxed text-pretty text-neutral-600">{children}</p>}
    </div>
  );
}
