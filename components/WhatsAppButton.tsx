import { site } from "@/lib/site";
import { WhatsAppIcon } from "./shared";
import { Button } from "./ui/be-ui-button";

export default function WhatsAppButton() {
  return (
    <aside aria-label="Atendimento rápido">
      <Button
        href={site.whatsapp.url}
        external
        variant="whatsapp"
        size="icon"
        aria-label="Agendar pelo WhatsApp"
        className="fixed right-4 bottom-4 z-50 size-14 rounded-full shadow-lg shadow-black/20"
      >
        <WhatsAppIcon className="size-7" />
      </Button>
    </aside>
  );
}
