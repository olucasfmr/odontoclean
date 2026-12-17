import Image from "next/image";
import { cases, site } from "@/lib/site";
import { SectionHeading } from "./shared";
import { ImageCompare } from "./ui/image-compare";

function CasePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={`/procedimentos/${src}.webp`}
      alt={alt}
      fill
      sizes="(min-width: 1152px) 560px, (min-width: 640px) 50vw, 100vw"
      className="object-cover object-[50%_35%]"
    />
  );
}

export default function Results() {
  return (
    <section id="resultados" className="px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="Antes e depois: simulações dos tratamentos">
            Arraste a barra para comparar.
          </SectionHeading>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-brand underline-offset-4 hover:underline"
          >
            Ver o Instagram da clínica
          </a>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {cases.map((c) => (
            <li key={c.id} className="rounded-xl border border-neutral-200 p-2">
              <ImageCompare
                before={<CasePhoto src={`${c.id}-antes`} alt={`Antes: ${c.before}`} />}
                after={<CasePhoto src={`${c.id}-depois`} alt={`Depois: ${c.after}`} />}
                label={`Comparar antes e depois: ${c.title}`}
                defaultPosition={c.start}
                aspectRatio="4 / 3"
              />
              <p aria-hidden="true" className="hidden justify-between px-2 pt-2 text-xs font-medium text-brand-dark big-text:flex">
                <span>Antes</span>
                <span>Depois</span>
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 px-2 pt-3 pb-1">
                <h3 className="text-sm font-medium">{c.title}</h3>
                <p className="text-xs text-neutral-600">Imagem ilustrativa</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
