import { MapPin } from "lucide-react";
import Image from "next/image";
import { nav, site, treatments } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./shared";
import { Button } from "./ui/be-ui-button";
import { FooterSection4, type FooterColumn, type FooterSocial } from "./ui/footer-section-4";

const socials: FooterSocial[] = [
  { label: "WhatsApp da Odontoclean", href: site.whatsapp.url, external: true, icon: <WhatsAppIcon className="size-5" /> },
  { label: "Instagram da Odontoclean", href: site.instagram.url, external: true, icon: <InstagramIcon className="size-5" /> },
  { label: "Odontoclean no Google Maps", href: site.maps.url, external: true, icon: <MapPin className="size-5" aria-hidden="true" /> },
];

const columns: FooterColumn[] = [
  { title: "Site", links: nav.map(({ label, href }) => ({ label, href })) },
  { title: "Tratamentos", links: treatments.map(({ title, id }) => ({ label: title, href: `#${id}` })) },
  {
    title: "Contato",
    links: [
      { label: `WhatsApp ${site.whatsapp.display}`, href: site.whatsapp.url, external: true },
      { label: `Telefone ${site.phone.display}`, href: site.phone.url },
      { label: `Instagram ${site.instagram.handle}`, href: site.instagram.url, external: true },
    ],
    note: (
      <address className="not-italic">
        {site.address.street}
        <br />
        {site.address.district}
      </address>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="px-2 pb-2 sm:px-4">
      <FooterSection4
        logo={
          <div className="flex items-center gap-3 brightness-0 invert">
            <Image src="/logo/simbolo.png" alt="" width={380} height={340} className="h-9 w-auto" />
            <Image src="/logo/wordmark.png" alt="Odontoclean" width={670} height={90} className="h-4 w-auto" />
          </div>
        }
        title={site.tagline}
        copyright="© Odontoclean · Lauro de Freitas, Bahia"
        socials={socials}
        columns={columns}
        cta={{
          title: "Agende sua avaliação",
          text: "Fale com a recepção e combine o melhor dia para a sua consulta.",
          action: (
            <Button arrow href={site.whatsapp.url} external>
              Agendar pelo WhatsApp
            </Button>
          ),
        }}
      />
    </footer>
  );
}
