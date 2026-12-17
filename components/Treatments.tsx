import Image from "next/image";
import { treatments, whatsappUrl } from "@/lib/site";
import { ArrowIcon, Placeholder, SectionHeading } from "./shared";

export default function Treatments() {
  return (
    <section id="tratamentos" className="bg-brand-mist/60 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading tag="Tratamentos" title="Do check-up ao implante, tudo em um só lugar">
          Comece por uma avaliação: o dentista examina, explica as opções e monta o plano com você.
        </SectionHeading>

        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => (
            <li key={t.id} id={t.id} className="scroll-mt-4">
              <a
                href={whatsappUrl(t.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center rounded-xl sm:flex-col sm:items-stretch bg-white p-3 transition-[scale,box-shadow] duration-[160ms] ease-out [-webkit-tap-highlight-color:transparent] hover:shadow-lg hover:shadow-brand/10 active:scale-[0.98] motion-reduce:active:scale-100"
              >
                {t.image ? (
                  <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg sm:aspect-[16/10] sm:w-full">
                    <Image src={t.image} alt={t.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 112px" className="object-cover" />
                  </div>
                ) : (
                  <Placeholder label={`Foto — ${t.title}`} className="aspect-square w-28 shrink-0 rounded-lg sm:aspect-[16/10] sm:w-full" />
                )}
                <div className="flex min-w-0 flex-1 items-end justify-between gap-4 p-2 pl-4 sm:pt-4 sm:pl-2">
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium wrap-anywhere hyphens-auto">{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t.summary}</p>
                  </div>
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-lg bg-brand-dark text-white transition-colors group-hover:bg-brand sm:flex">
                    <ArrowIcon />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
