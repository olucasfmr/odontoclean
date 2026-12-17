import { reviews, site } from "@/lib/site";
import { Button } from "./ui/be-ui-button";

const STAR_PATH = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z";

/** `value` no formato do site ("4,8"). A parte decimal preenche a última estrela proporcionalmente. */
function Stars({ value = "5", emptyClass = "" }: { value?: string; emptyClass?: string }) {
  const filled = Number(value.replace(",", "."));
  return (
    <span role="img" className="flex gap-0.5 text-amber-400" aria-label={`${value} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => {
        const empty = Math.min(1, Math.max(0, i + 1 - filled)) * 100;
        return (
          <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="size-4" aria-hidden="true">
            {empty > 0 && <path d={STAR_PATH} className={emptyClass} />}
            <path d={STAR_PATH} style={{ clipPath: `inset(0 ${empty}% 0 0)` }} />
          </svg>
        );
      })}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="avaliacoes" className="px-2 sm:px-4">
      <div className="on-dark rounded-2xl bg-brand-dark px-6 py-16 md:py-20 text-white sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <span className="inline-block rounded-md border border-white/40 px-2.5 py-1 text-xs font-medium tracking-wide uppercase">
                Avaliações no Google
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">
                O que os pacientes dizem
              </h2>
              <p className="mt-6 text-8xl font-normal tracking-tight">{site.rating.value}</p>
              <div className="mt-3 flex items-center gap-3">
                <Stars value={site.rating.value} emptyClass="text-white/30" />
                <span className="text-sm text-white/70">{site.rating.count} avaliações</span>
              </div>
              <div className="mt-8">
                <Button arrow href={site.maps.url} external variant="light">
                  Ver todas no Google
                </Button>
              </div>
            </div>

            <ul className="-mx-6 flex min-w-0 snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto overscroll-x-contain px-6 pb-2 sm:-mx-10 sm:scroll-px-10 sm:px-10 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:p-0">
              {reviews.map((r) => (
                <li key={r.author} className="flex w-[85%] shrink-0 snap-start flex-col rounded-xl bg-white p-6 md:w-auto text-ink md:first:row-span-2">
                  <Stars />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed whitespace-pre-line">“{r.text}”</blockquote>
                  <footer className="mt-6 flex items-center gap-3 border-t border-neutral-200 pt-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-medium text-brand-dark">
                      {[...r.author][0]}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium wrap-anywhere">{r.author}</p>
                      <p className="text-xs text-neutral-500">Google · {r.when}</p>
                    </div>
                  </footer>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
