"use client";

import { MotionConfig, motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/be-ui-button";

// Granulado em bloco de 200px que se repete: o navegador desenha o ruído uma vez, não no cartão inteiro.
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>',
)}")`;

// O cartão da marca conduz; o de links acompanha com um movimento menor.
const rise = (y: number, delay: number): Variants => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] } },
});
const brandVariants = rise(16, 0);
const linksVariants = rise(10, 0.08);

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
  /** Conteúdo sem link, abaixo da lista. */
  note?: ReactNode;
}

export interface FooterSocial extends FooterLink {
  icon: ReactNode;
}

interface FooterSection4Props {
  logo: ReactNode;
  title: string;
  copyright: string;
  socials: FooterSocial[];
  columns: FooterColumn[];
  cta: { title: string; text: string; action: ReactNode };
}

const linkProps = ({ href, external }: FooterLink) =>
  external ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };

export function FooterSection4({ logo, title, copyright, socials, columns, cta }: FooterSection4Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="flex flex-col gap-2 lg:flex-row"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -100px" }}
      >
        <motion.div
          className="on-dark relative isolate flex min-h-[300px] flex-col justify-between gap-12 overflow-hidden rounded-2xl bg-brand p-6 text-white sm:p-10 lg:w-1/3"
          variants={brandVariants}
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-90 mix-blend-multiply"
            style={{ backgroundImage: NOISE }}
            aria-hidden="true"
          />
          {logo}
          <div>
            <p className="max-w-[18ch] text-2xl leading-tight font-medium tracking-tight text-balance">{title}</p>
            <ul className="mt-6 flex gap-2">
              {socials.map((social) => (
                <li key={social.href}>
                  <Button href={social.href} external={social.external} variant="inverse" size="icon" aria-label={social.label}>
                    {social.icon}
                  </Button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-white/90">{copyright}</p>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col justify-between gap-12 rounded-2xl border border-border bg-background p-6 sm:p-10 lg:w-2/3"
          variants={linksVariants}
        >
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[0.8fr_1fr_1.3fr]">
            {columns.map((column) => (
              <nav key={column.title} aria-label={`Rodapé: ${column.title}`} className="last:max-md:col-span-2">
                <p className="font-medium">{column.title}</p>
                <ul className="mt-2 text-sm text-muted-foreground lg:mt-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        {...linkProps(link)}
                        className="inline-flex min-h-11 items-center transition-[color,translate] duration-150 ease-out hover:translate-x-0.5 hover:text-brand active:text-brand motion-reduce:hover:translate-x-0 lg:min-h-8"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                {column.note && <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{column.note}</div>}
              </nav>
            ))}
          </div>

          <div className="flex flex-col items-start gap-5 border-t border-border pt-8 xl:flex-row xl:items-center xl:gap-12">
            <div>
              <p className="font-medium">{cta.title}</p>
              <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">{cta.text}</p>
            </div>
            {cta.action}
          </div>
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
