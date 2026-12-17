"use client";

import type { LenisOptions } from "lenis";
import { ReactLenis } from "lenis/react";

const options: LenisOptions = {
  lerp: 0.14,
  // A curva padrão do Lenis (expo) arranca rápido demais em saltos longos.
  anchors: { duration: 1, easing: (t) => 1 - (1 - t) ** 3 },
};

/** Suaviza a roda do mouse e os links internos. Toque e "reduzir movimento" seguem nativos. */
export default function SmoothScroll() {
  return <ReactLenis root options={options} />;
}
