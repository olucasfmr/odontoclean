import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/be-ui-button";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Página não encontrada | Odontoclean" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-between gap-12 bg-brand-soft p-6 text-ink sm:p-12">
      <Link href="/" className="flex min-h-11 items-center gap-3">
        <Image src="/logo/simbolo.png" alt="" width={380} height={340} className="h-9 w-auto" />
        <Image src="/logo/wordmark.png" alt="Odontoclean, página inicial" width={670} height={90} className="h-4 w-auto" />
      </Link>
      <div className="max-w-xl">
        <h1 className="text-4xl leading-tight font-medium tracking-tight text-balance sm:text-6xl">Esta página não existe</h1>
        <p className="mt-4 leading-relaxed text-ink/80">
          O endereço pode ter mudado ou sido digitado errado. Volte ao início ou fale com a recepção.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={site.whatsapp.url} external arrow>
            Falar pelo WhatsApp
          </Button>
          <Link href="/" className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-brand-dark underline-offset-4 hover:underline">
            Voltar ao início
          </Link>
        </div>
      </div>
      <p className="text-sm text-ink/80">{site.address.street}, {site.address.district}</p>
    </main>
  );
}
