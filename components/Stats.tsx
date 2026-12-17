import Image from "next/image";
import { site } from "@/lib/site";

interface StatCardProps {
  label: string;
  value: string | number;
  className: string;
}

function StatCard({ label, value, className }: StatCardProps) {
  return (
    <div className={`flex aspect-square flex-col justify-between rounded-xl p-4 ${className}`}>
      <p className="max-w-[16ch] text-[13px] leading-snug">{label}</p>
      <p className="text-5xl font-normal tracking-tight sm:text-6xl md:text-5xl lg:text-6xl">{value}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section aria-label="A Odontoclean em números" className="mx-auto max-w-5xl px-6 pt-8 pb-20">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.15fr]">
        <div className="grid grid-cols-2 gap-2 sm:max-w-md">
          <StatCard label="Anos transformando sorrisos em Lauro de Freitas" value={`+${site.yearsActive}`} className="bg-brand-dark text-white" />
          <StatCard label="Nota média dos pacientes no Google" value={site.rating.value} className="bg-brand-soft text-ink" />
          <div className="relative aspect-square overflow-hidden rounded-xl">
            <Image
              src="/imagens/Consulta-2.png"
              alt="Modelo de arcada dentária usado na consulta"
              fill
              sizes="700px"
              className="origin-[42%_82%] scale-[2.4] object-cover object-[38%_50%]"
            />
          </div>
          <StatCard label="Avaliações de pacientes no Google" value={site.rating.count} className="bg-brand-mist text-ink" />
        </div>
        <Image
          src="/imagens/raio-x.png"
          alt="Radiografia lateral em tons de azul mostrando a arcada dentária"
          width={1280}
          height={1024}
          sizes="(min-width: 1024px) 620px, (min-width: 768px) 55vw, 100vw"
          className="h-auto w-full brightness-[1.03] mask-t-from-75% mask-b-from-75% mask-l-from-65% mask-r-from-65% xl:w-[calc(100%+6rem)] xl:max-w-none"
        />
      </div>
    </section>
  );
}
