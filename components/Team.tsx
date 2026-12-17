import Image from "next/image";
import { SectionHeading } from "./shared";

// Foto ilustrativa: trocar por cards com nome, cargo e CRO quando houver fotos da equipe real.
export default function Team() {
  return (
    <section id="equipe" className="px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading title="Quem vai atender você">
          Ficou com dúvida? Pergunte na recepção ou durante a consulta.
        </SectionHeading>
        <figure>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src="/imagens/Equipe-2.png"
              alt="Três profissionais de odontologia sorrindo em um consultório"
              fill
              sizes="(min-width: 1024px) 660px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-neutral-600">Imagem ilustrativa</figcaption>
        </figure>
      </div>
    </section>
  );
}
