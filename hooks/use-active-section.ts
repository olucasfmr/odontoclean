"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SETTLE_MS = 150;

/**
 * Seção visível no momento. `ids` precisa seguir a ordem da página e ser uma referência estável.
 * Depois de `select`, a seção escolhida fica ativa até a rolagem parar, para o marcador
 * não passar por todas as seções do caminho.
 */
export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0]);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const selecting = useRef(false);

  const update = useCallback(() => {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const line = window.innerHeight * 0.4;
    const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
    setActiveId((atEnd ? ids.at(-1) : passed.at(-1)) ?? ids[0]);
  }, [ids]);

  const waitForSettle = useCallback(() => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      selecting.current = false;
      update();
    }, SETTLE_MS);
  }, [update]);

  const select = useCallback(
    (id: string) => {
      selecting.current = true;
      setActiveId(id);
      waitForSettle();
    },
    [waitForSettle],
  );

  useEffect(() => {
    let frame = requestAnimationFrame(update);
    const onScroll = () => {
      if (selecting.current) return waitForSettle();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [update, waitForSettle]);

  return { activeId, select };
}
