import Image from "next/image";
import { treatments, whatsappUrl } from "@/lib/site";
import { SectionHeading } from "./shared";

const FEATURED = 2;

export default function Treatments() {
  return (
    <section id="tratamentos" className="bg-brand-mist/60 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Qual tratamento você procura?">
          Comece por uma avaliação: o dentista examina, explica as opções e monta o plano com você.
        </SectionHeading>

        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map((t, i) => {
            const featured = i < FEATURED;
            return (
              <li key={t.id} id={t.id} className={`scroll-mt-4 ${featured ? "lg:col-span-2" : ""}`}>
                <a
                  href={whatsappUrl(t.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full rounded-xl bg-white p-3 transition-[scale,box-shadow] duration-[160ms] ease-out [-webkit-tap-highlight-color:transparent] hover:shadow-lg hover:shadow-brand/10 active:scale-[0.98] motion-reduce:active:scale-100 sm:flex-col sm:items-stretch ${
                    featured ? "flex-col" : "items-center big-text:flex-col big-text:items-stretch"
                  }`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden rounded-lg sm:aspect-[16/10] sm:w-full ${
                      featured ? "aspect-[16/10] w-full lg:aspect-[16/9]" : "aspect-square w-28 big-text:aspect-[16/10] big-text:w-full"
                    }`}
                  >
                    <Image
                      src={t.image}
                      alt={t.alt}
                      fill
                      sizes={
                        featured
                          ? "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                          : "(min-width: 1024px) 270px, (min-width: 640px) 50vw, 170px"
                      }
                      className="object-cover"
                    />
                  </div>
                  <div className={`flex min-w-0 flex-1 flex-col p-2 sm:pt-4 sm:pl-2 ${featured ? "pt-4" : "pl-4 big-text:pt-4 big-text:pl-2"}`}>
                    <h3 className={`font-medium wrap-anywhere hyphens-auto ${featured ? "text-2xl tracking-tight big-text:text-xl" : "text-lg"}`}>{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t.summary}</p>
                    <span className="mt-auto pt-3 text-sm font-medium text-brand underline-offset-4 group-hover:underline">Agendar pelo WhatsApp</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
