"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import NextImage from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const TILE_SIZE = 256;
// 5x3 tiles cobrem o card aberto em qualquer largura da coluna, com o ponto sempre no centro.
const TILE_COLUMNS = [-2, -1, 0, 1, 2];
const TILE_ROWS = [-1, 0, 1];

const tileUrl = (z: number, x: number, y: number) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;

interface LocationMapProps {
  location: string;
  latitude: number;
  longitude: number;
  /** Zoom do mapa (1-18) */
  zoom?: number;
  className?: string;
  defaultExpanded?: boolean;
}

// Posição fracionária em tiles: a parte decimal é usada para centralizar o marcador no endereço exato.
function latLngToTile(lat: number, lng: number, zoom: number) {
  const n = 2 ** zoom;
  const latRad = (lat * Math.PI) / 180;
  return {
    x: ((lng + 180) / 360) * n,
    y: ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n,
  };
}

function formatCoordinates(lat: number, lng: number) {
  const format = (value: number) => Math.abs(value).toFixed(4).replace(".", ",");
  return `${format(lat)}° ${lat >= 0 ? "N" : "S"}, ${format(lng)}° ${lng >= 0 ? "L" : "O"}`;
}

export function LocationMap({
  location,
  latitude,
  longitude,
  zoom = 16,
  className,
  defaultExpanded = false,
}: LocationMapProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const reducedMotion = useReducedMotion();
  const center = latLngToTile(latitude, longitude, zoom);
  const tileX = Math.floor(center.x);
  const tileY = Math.floor(center.y);
  const fade = { duration: reducedMotion ? 0 : 0.3 };

  return (
    <motion.div
      className={cn("group relative overflow-hidden rounded-2xl border border-border bg-background", className)}
      initial={false}
      animate={{ width: isExpanded ? "100%" : "300px", height: isExpanded ? 400 : 150 }}
      transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 40 }}
    >
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            className="pointer-events-none absolute inset-0 bg-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fade}
          >
            {TILE_ROWS.flatMap((dy) =>
              TILE_COLUMNS.map((dx) => (
                <NextImage
                  key={`${dx}:${dy}`}
                  src={tileUrl(zoom, tileX + dx, tileY + dy)}
                  alt=""
                  width={TILE_SIZE}
                  height={TILE_SIZE}
                  unoptimized
                  className="absolute max-w-none brightness-[1.04] saturate-[0.55]"
                  style={{
                    left: `calc(50% + ${Math.round((tileX + dx - center.x) * TILE_SIZE)}px)`,
                    top: `calc(50% + ${Math.round((tileY + dy - center.y) * TILE_SIZE)}px)`,
                  }}
                />
              )),
            )}

            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-background to-transparent" />

            {/* A ponta do marcador fica sobre a coordenada */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-[3px] text-brand drop-shadow-[0_2px_6px_rgb(9_49_196/0.45)]"
              aria-hidden="true"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="currentColor" />
              <circle cx="12" cy="9" r="2.5" fill="#fff" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {!isExpanded && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute top-5 left-5 size-5 text-brand" aria-hidden="true">
          <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" />
        </svg>
      )}

      <button
        type="button"
        onClick={() => setIsExpanded((value) => !value)}
        aria-expanded={isExpanded}
        aria-label={isExpanded ? "Recolher mapa" : `Ver no mapa: ${location}`}
        className="absolute inset-0 rounded-2xl focus-visible:outline-offset-[-4px]"
      />

      <span className="pointer-events-none absolute top-4 right-4 flex size-9 items-center justify-center rounded-lg bg-brand-dark text-white transition-colors group-hover:bg-brand">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
          {isExpanded ? <path d="M13 3L9.5 6.5M9.5 3.5v3h3M3 13l3.5-3.5M6.5 12.5v-3h-3" /> : <path d="M9.5 6.5L13 3M10 3h3v3M6.5 9.5L3 13M6 13H3v-3" />}
        </svg>
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-sm">
        <p className="font-medium text-foreground">{location}</p>
        {isExpanded && (
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <p>{formatCoordinates(latitude, longitude)}</p>
            {/* Crédito exigido pela licença do OpenStreetMap */}
            <p className="pointer-events-auto relative">
              ©{" "}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:underline">
                OpenStreetMap
              </a>
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
