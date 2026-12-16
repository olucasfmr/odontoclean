import Image from "next/image";
import { site } from "@/lib/site";
import Marquee from "./Marquee";
import { CtaLink, Tag } from "./ui";

export default function About() {
  return (
    <section id="sobre" className="scroll-mt-20 overflow-hidden py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[1fr_1.15fr]">
        {/* multiply elimina o fundo branco do PNG e deixa o texto rolante aparecer através do dente */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[280px] mix-blend-multiply md:-mb-44 md:max-w-[400px]">
          <Image
            src="/imagens/dente-azul.png"
            alt="Ilustração de um dente molar azul translúcido"
            width={1024}
            height={1536}
            sizes="(min-width: 768px) 400px, 280px"
            className="h-auto w-full brightness-[1.03]"
          />
        </div>
        <div>
          <Tag>Seu sorriso, nossa prioridade</Tag>
          <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight text-balance sm:text-[34px]">
            Uma clínica de confiança no Centro de Lauro de Freitas
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-600">
            Há mais de {site.yearsActive} anos cuidamos de sorrisos com estética dental, implantes e próteses. Você é
            atendido com calma, entende cada etapa do tratamento e sai daqui sabendo o que foi feito.
          </p>
          <div className="mt-8">
            <CtaLink href={site.phone.url}>Ligue {site.phone.display}</CtaLink>
          </div>
        </div>
      </div>

      <Marquee text="Seu sorriso, nossa prioridade." />
    </section>
  );
}
