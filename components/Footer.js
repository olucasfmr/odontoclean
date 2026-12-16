import Image from "next/image";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="px-2 pb-2 sm:px-4">
      <div className="on-dark rounded-2xl bg-ink px-6 py-12 text-white/80 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3">
              <Image src="/logo/simbolo.png" alt="" width={380} height={340} className="h-7 w-auto" />
              <Image src="/logo/wordmark.png" alt="Odontoclean" width={670} height={90} className="h-3.5 w-auto" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.tagline}.</p>
          </div>
          <nav aria-label="Rodapé">
            <p className="text-sm font-medium text-white">Navegação</p>
            <ul className="mt-2 grid text-sm md:mt-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex min-h-11 items-center hover:text-white md:min-h-7">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="text-sm">
            <p className="font-medium text-white">Contato</p>
            <ul className="mt-2 grid md:mt-4">
              <li>
                <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white md:min-h-7">
                  WhatsApp {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={site.phone.url} className="inline-flex min-h-11 items-center hover:text-white md:min-h-7">
                  Telefone {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white md:min-h-7">
                  Instagram {site.instagram.handle}
                </a>
              </li>
              <li className="pt-2 leading-relaxed">
                {site.address.street}
                <br />
                {site.address.district}
              </li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-xs text-white/60">
          © Odontoclean · Lauro de Freitas, Bahia
        </p>
      </div>
    </footer>
  );
}
