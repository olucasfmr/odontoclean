import { site } from "@/lib/site";
import { Placeholder, SectionHeading } from "./ui";

const cases = ["Lentes de contato dental", "Implante unitário", "Clareamento", "Prótese protocolo"];

export default function Results() {
  return (
    <section id="resultados" className="scroll-mt-20 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading tag="Resultados" title="Antes e depois de pacientes da clínica" />
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-brand underline-offset-4 hover:underline"
          >
            Ver mais no Instagram
          </a>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {cases.map((c) => (
            <li key={c} className="rounded-xl border border-neutral-200 p-2">
              <div className="grid grid-cols-2 gap-2">
                <Placeholder label="Antes" tone="gray" className="aspect-[4/3] rounded-lg" />
                <Placeholder label="Depois" className="aspect-[4/3] rounded-lg" />
              </div>
              <p className="px-2 pt-3 pb-1 text-sm font-medium">{c}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
