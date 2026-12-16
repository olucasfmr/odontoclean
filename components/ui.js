export function ArrowIcon({ className = "size-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Bloco de imagem provisório: mostra o que deve entrar no lugar.
export function Placeholder({ label, className = "", tone = "light" }) {
  const tones = {
    light: "bg-brand-mist text-brand-dark/75",
    dark: "bg-white/5 text-white/40",
    gray: "bg-neutral-200 text-neutral-600",
  };
  return (
    <div
      role="img"
      aria-label={`Imagem provisória: ${label}`}
      className={`flex items-center justify-center p-4 text-center text-xs font-medium tracking-wide uppercase ${tones[tone]} ${className}`}
    >
      {label}
    </div>
  );
}

export function Tag({ children }) {
  return (
    <span className="inline-block rounded-md border border-ink/40 px-2.5 py-1 text-xs font-medium tracking-wide uppercase">
      {children}
    </span>
  );
}

// Botão escuro + quadrado com seta, como no CTA da referência.
export function CtaLink({ href, children, external = false, light = false }) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const color = light
    ? "bg-white text-brand-dark group-hover:bg-brand-soft"
    : "bg-brand-dark text-white group-hover:bg-brand";
  return (
    <a href={href} {...ext} className="group inline-flex items-stretch gap-1 text-sm font-medium">
      <span className={`flex items-center rounded-lg px-5 py-3 transition-colors ${color}`}>{children}</span>
      <span className={`flex w-11 items-center justify-center rounded-lg transition-colors ${color}`}>
        <ArrowIcon />
      </span>
    </a>
  );
}

export function SectionHeading({ tag, title, children }) {
  return (
    <div className="max-w-2xl">
      <Tag>{tag}</Tag>
      <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 leading-relaxed text-neutral-600">{children}</p>}
    </div>
  );
}
