import Image from "next/image";
import { site } from "@/lib/site";

const cards = [
  { href: "#implantes", title: "Implantes dentários", subtitle: "Para repor dentes perdidos", image: "/imagens/implante3d-recorte.png", width: 935, height: 905, position: "-right-[20%] w-[92%] -translate-y-[17%]", dark: true },
  { href: "#ortodontia", title: "Ortodontia", subtitle: "Aparelhos e alinhadores", image: "/imagens/arcada-azul-recorte.png", width: 1301, height: 770, position: "-right-[14%] w-full -translate-y-[36%]", dark: false },
];

export default function Hero() {
  return (
    <section id="inicio" className="px-2 sm:px-4">
      <div className="relative on-dark overflow-hidden rounded-2xl bg-ink text-white lg:min-h-[640px]">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[72%]">
          <Image
            src="/imagens/Consulta.jpg"
            alt="Dentista conversando com uma paciente no consultório"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 72vw, 100vw"
            className="animate-settle object-cover object-[25%_50%] grayscale lg:object-center"
          />
          <div className="absolute inset-y-0 right-0 -left-px bg-ink/65 lg:bg-transparent lg:bg-linear-to-r lg:from-ink lg:from-2% lg:via-ink/45 lg:to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-linear-to-t from-ink/70 to-transparent lg:block" />
        </div>

        <div className="relative flex flex-col gap-10 p-6 sm:p-10 lg:min-h-[640px] lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:p-12">
          <div className="animate-rise lg:mb-2">
            <div className="flex flex-wrap gap-x-10 text-sm text-white/90">
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-white">
                {site.instagram.handle}
              </a>
              <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-white">
                {site.whatsapp.display}
              </a>
            </div>
            <h1 className="mt-3 text-[min(3rem,calc((100vw-4rem)/7.6))] leading-[0.98] font-normal tracking-tight sm:text-7xl lg:text-[clamp(3.5rem,6.1vw,5.5rem)] lg:whitespace-nowrap">
              Sorrisos
              <br />
              saudáveis
              <br />
              começam aqui :)
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3 big-text:grid-cols-1 lg:max-w-[620px] lg:min-w-0 lg:flex-1">
            {cards.map((card, i) => (
              <a
                key={card.title}
                href={card.href}
                // Os cards acompanham o título: entram depois e sobem menos.
                style={{ animationDelay: `${120 + i * 80}ms` }}
                className={`group animate-rise [--rise:10px] transition-[scale] duration-[160ms] ease-out [-webkit-tap-highlight-color:transparent] active:scale-[0.98] motion-reduce:active:scale-100 relative flex min-h-[275px] flex-col justify-end overflow-hidden rounded-xl p-4 sm:min-h-[250px] lg:min-h-[275px] xl:min-h-[250px] sm:p-5 ${
                  card.dark ? "border border-white/15 bg-white/10 backdrop-blur" : "bg-brand-soft text-ink"
                }`}
              >
                <Image
                  src={card.image}
                  alt=""
                  width={card.width}
                  height={card.height}
                  sizes="(min-width: 1024px) 310px, 48vw"
                  className={`absolute top-0 h-auto max-w-none transition-[scale,rotate] duration-300 ease-out group-hover:scale-105 group-hover:rotate-2 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0 ${card.position}`}
                />
                {/* Escurece a base do cartão: o texto passa sobre o implante e a foto. */}
                {card.dark && <span className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-ink from-40% to-transparent" aria-hidden="true" />}
                <p className="relative text-lg font-medium sm:text-xl lg:text-lg xl:text-xl">{card.title}</p>
                <p className={`relative mt-1 text-xs ${card.dark ? "text-white/90" : "text-ink/80"}`}>{card.subtitle}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
