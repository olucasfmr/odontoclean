import Image from "next/image";
import { site } from "@/lib/site";
import { Button } from "./ui/be-ui-button";

export default function About() {
  return (
    <section id="sobre" className="py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[1fr_1.15fr]">
        <div className="mx-auto w-full max-w-[280px] md:max-w-[400px]">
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
          <h2 className="text-3xl leading-tight font-medium tracking-tight text-balance sm:text-[2.125rem]">
            Há mais de {site.yearsActive} anos cuidando de sorrisos no Centro de Lauro de Freitas
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-600">
            Fazemos implantes, ortodontia, próteses e estética dental no mesmo endereço. O dentista explica cada etapa do
            tratamento com você.
          </p>
          <div className="mt-8">
            <Button href={site.phone.url}>Ligue {site.phone.display}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
