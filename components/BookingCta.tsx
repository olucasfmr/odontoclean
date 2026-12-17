import { site } from "@/lib/site";
import { Button } from "./ui/be-ui-button";

export default function BookingCta() {
  return (
    <section aria-labelledby="agendar-titulo" className="px-2 pt-2 sm:px-4">
      <div className="rounded-2xl bg-brand-soft px-6 py-12 big-text:px-4 sm:px-10 md:py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 id="agendar-titulo" className="text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
              Agende sua avaliação
            </h2>
            <p className="mt-3 leading-relaxed text-ink/80">
              Fale com a recepção pelo WhatsApp e combine o melhor dia para a sua avaliação.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button arrow href={site.whatsapp.url} external>
              Agendar pelo WhatsApp
            </Button>
            <a
              href={site.phone.url}
              className="inline-flex min-h-11 items-center text-sm font-medium text-brand-dark underline-offset-4 hover:underline"
            >
              Ou ligue {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
