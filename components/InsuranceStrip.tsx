import { insurers } from "@/lib/site";

export default function InsuranceStrip() {
  return (
    <section aria-label="Convênios aceitos" className="mx-auto max-w-6xl px-6 py-14">
      <ul className="grid grid-cols-2 big-text:grid-cols-1 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        {insurers.map((name, i) => (
          <li
            key={i}
            className="flex min-h-12 items-center justify-center px-2 py-1.5 text-center rounded-md border border-dashed border-brand-dark/25 text-xs font-medium tracking-wide text-brand-dark/75 uppercase"
          >
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
