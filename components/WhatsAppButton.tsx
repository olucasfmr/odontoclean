import { site } from "@/lib/site";
import { WhatsAppIcon } from "./shared";
import { Button } from "./ui/be-ui-button";

export default function WhatsAppButton() {
  return (
    <aside aria-label="Atendimento rápido">
      {/* Contorno duplo: o botão passa sobre seções claras e azuis. */}
      <Button
        href={site.whatsapp.url}
        external
        variant="whatsapp"
        size="icon"
        aria-label="Agendar pelo WhatsApp"
        className="fixed right-4 bottom-4 z-50 size-14 big-text:size-11 rounded-full shadow-lg shadow-black/20 focus-visible:ring-4 focus-visible:ring-brand-dark focus-visible:outline-offset-0 focus-visible:outline-white"
      >
        <WhatsAppIcon className="size-7" />
      </Button>
    </aside>
  );
}
