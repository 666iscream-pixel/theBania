"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { photoUrl, type Photo } from "@/lib/gallery";
import { useDemo } from "@/lib/store";
import { useMediaUrl } from "@/lib/media";

// Siatka zdjęć + podgląd na pełnym ekranie (strzałki, Esc, kliknięcie w tło).
// Zdjęcia zmienia właściciel w panelu; przed hydratacją pokazujemy domyślne.
export function Gallery({ photos: initial }: { photos: Photo[] }) {
  const { ready, admin } = useDemo();
  const photos = ready ? admin.gallery : initial;
  const [open, setOpen] = useState<number | null>(null);
  const cols = useColumns();
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, move]);

  return (
    <>
      {/* Kolejność jak w panelu: od lewej do prawej, wiersz po wierszu (element i trafia do kolumny i % n). */}
      <div className="flex gap-3 lg:gap-4">
        {Array.from({ length: cols }, (_, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-4">
            {photos.map((p, i) =>
              i % cols !== c ? null : (
                <button key={`${i}-${p.src.slice(-24)}`} onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-[1.5rem]" aria-label={p.alt}>
                  <span className="relative block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.video ? p.poster : photoUrl(p.src, asset, true)} alt={p.alt} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
                    {p.video && <PlayBadge />}
                  </span>
                </button>
              ),
            )}
          </div>
        ))}
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={photos[open].alt} className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 px-2 py-10 sm:px-20" onClick={() => setOpen(null)}>
          {photos[open].video ? (
            <Video key={photos[open].src} src={photos[open].src} poster={photos[open].poster} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl(photos[open].src, asset)} alt={photos[open].alt} className="h-full w-full rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
          )}
          <button onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-cream/90 px-4 py-3 text-xl font-bold text-ink sm:left-4" aria-label="Poprzednie zdjęcie">←</button>
          <button onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-cream/90 px-4 py-3 text-xl font-bold text-ink sm:right-4" aria-label="Następne zdjęcie">→</button>
          <button onClick={() => setOpen(null)} className="absolute right-3 top-2 z-10 rounded-full bg-cream/90 px-3.5 py-2 font-bold text-ink" aria-label="Zamknij">✕</button>
          <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm text-cream/80">{open + 1} / {photos.length}</p>
        </div>
      )}
    </>
  );
}

function PlayBadge() {
  return (
    <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/60 text-2xl text-cream backdrop-blur">▶</span>
    </span>
  );
}

function Video({ src, poster }: { src: string; poster?: string }) {
  const url = useMediaUrl(src);
  return (
    <video
      src={url || undefined}
      poster={poster}
      controls
      autoPlay
      playsInline
      className="h-full w-full rounded-2xl object-contain"
      onClick={(e) => e.stopPropagation()}
    />
  );
}

// Liczba kolumn jak wcześniej w CSS: 2 / 3 od 768 px / 4 od 1024 px.
function useColumns() {
  const [n, setN] = useState(2);
  useEffect(() => {
    const calc = () => setN(window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 3 : 2);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  return n;
}
