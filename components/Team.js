import Image from "next/image";
import { SectionHeading } from "./ui";

// Foto ilustrativa: trocar por cards com nome, cargo e CRO quando houver fotos da equipe real.
export default function Team() {
  return (
    <section id="equipe" className="scroll-mt-20 px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading tag="Equipe" title="Quem cuida do seu sorriso">
          Da recepção ao procedimento, você é recebido com atenção e tem espaço para tirar todas as dúvidas.
        </SectionHeading>
        <figure>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src="/imagens/Equipe-2.png"
              alt="Três profissionais de odontologia sorrindo em um consultório"
              fill
              sizes="(min-width: 1024px) 660px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-neutral-600">Imagem ilustrativa</figcaption>
        </figure>
      </div>
    </section>
  );
}
