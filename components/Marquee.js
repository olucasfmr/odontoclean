export default function Marquee({ text }) {
  return (
    <div className="mt-12">
      <div aria-hidden="true" className="flex w-max animate-marquee whitespace-nowrap select-none">
        {[0, 1].map((n) => (
          <span key={n} className="pr-12 text-6xl font-normal tracking-tight text-neutral-200 sm:text-8xl">
            {text} {text}{" "}
          </span>
        ))}
      </div>
    </div>
  );
}
