import { site } from "@/lib/site";
import { SectionHeading } from "./shared";
import { Button } from "./ui/be-ui-button";
import { LocationMap } from "./ui/expanded-map";

export default function Location() {
  return (
    <section id="contato" className="px-6 pb-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading title="Estamos no Centro de Lauro de Freitas" />
          <dl className="mt-8 grid gap-6 text-sm">
            <div>
              <dt className="font-medium">Endereço</dt>
              <dd className="mt-1 leading-relaxed text-neutral-600">
                {site.address.street}
                <br />
                {site.address.district}, {site.address.zip}
                <br />
                {site.address.reference}
              </dd>
            </div>
            <div>
              <dt className="font-medium">Horário</dt>
              {site.hours.map((h) => (
                <dd key={h.days} className="mt-1 text-neutral-600">
                  {h.days}:{" "}
                  {h.time ?? (
                    <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-brand hover:underline pointer-fine:min-h-6">
                      consulte pelo WhatsApp
                    </a>
                  )}
                </dd>
              ))}
            </div>
            <div>
              <dt className="font-medium">Contato</dt>
              <dd className="mt-1 text-neutral-600">
                WhatsApp:{" "}
                <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-brand hover:underline pointer-fine:min-h-6">
                  {site.whatsapp.display}
                </a>
              </dd>
              <dd className="mt-1 text-neutral-600">
                Telefone:{" "}
                <a href={site.phone.url} className="inline-flex min-h-11 items-center text-brand hover:underline pointer-fine:min-h-6">
                  {site.phone.display}
                </a>
              </dd>
            </div>
          </dl>
          <div className="mt-8">
            <Button arrow href={site.maps.url} external>
              Abrir no Google Maps
            </Button>
          </div>
        </div>

        <LocationMap
          location={site.address.street}
          latitude={site.maps.latitude}
          longitude={site.maps.longitude}
          defaultExpanded
        />
      </div>
    </section>
  );
}
