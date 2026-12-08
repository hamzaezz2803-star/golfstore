"use client";

/*
 * Composant externe « CoverflowCarousel », adapté au projet :
 * couleurs du thème, next/image, libellés traduisibles, cibles tactiles de 44 px,
 * boutons à rayon modéré (pas de pilule).
 */

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export interface CoverflowSlide {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  meta?: { label: string; value: string }[];
}

export interface CoverflowLabels {
  region: string;
  previous: string;
  next: string;
  goTo: string;
  of: string;
}

export interface CoverflowCarouselProps {
  slides: CoverflowSlide[];
  labels: CoverflowLabels;
  /** Inclinaison du premier voisin, en degrés. */
  rotate?: number;
  /** Recul du premier voisin, en fraction de la largeur d'une carte. */
  depth?: number;
  /** Distance de l'observateur, en multiple de la largeur d'une carte. */
  perspective?: number;
  /** Exposant de la distance : sous 1, l'inclinaison s'atténue vers les bords. */
  falloff?: number;
  /** Opacité perdue à chaque pas depuis le centre. */
  fade?: number;
  /** Longueur CSS ; tout le reste en découle. */
  cardWidth?: string;
  /** Espace entre les cartes, en fraction de leur largeur. */
  gap?: number;
  imageSizes?: string;
  loop?: boolean;
  showCaption?: boolean;
  showPagination?: boolean;
  showNavigation?: boolean;
  className?: string;
  cardClassName?: string;
}

export function CoverflowCarousel({
  slides,
  labels,
  rotate = 44,
  depth = 0.6,
  perspective = 3,
  falloff = 0.56,
  fade = 0.1,
  cardWidth = "clamp(148px, 22vw, 260px)",
  gap = 0.05,
  imageSizes = "260px",
  loop = true,
  showCaption = false,
  showPagination = false,
  showNavigation = false,
  className,
  cardClassName,
}: CoverflowCarouselProps) {
  const count = slides.length;

  const frameRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  /** Index fractionnaire de la carte au centre : la seule source de vérité. */
  const posRef = React.useRef(0);
  /** Destination de l'animation en cours, pour ne pas perdre une touche pressée en vol. */
  const targetRef = React.useRef(0);
  const widthRef = React.useRef(0);
  const rafRef = React.useRef<number | null>(null);
  const dragRef = React.useRef<{ id: number; x: number; pos: number; v: number; t: number } | null>(null);

  const [selected, setSelected] = React.useState(0);

  const indexAt = React.useCallback((pos: number) => ((Math.round(pos) % count) + count) % count, [count]);

  // Écriture directe dans le DOM : pas de rendu React à chaque image.
  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    const pitch = width * (1 + gap);
    const pos = posRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      // Distance repliée sur le plus court chemin de l'anneau : c'est toute la boucle.
      let offset = index - pos;
      if (loop) {
        offset = ((offset % count) + count) % count;
        if (offset > count / 2) offset -= count;
      }
      const distance = Math.abs(offset);
      const ramp = Math.pow(distance, falloff);
      // Plafonnée avant la tranche, pour qu'une carte lointaine ne se retourne jamais.
      const tilt = Math.min(rotate * ramp, 82) * Math.sign(offset);

      card.style.transform =
        `translateX(calc(-50% + ${offset * pitch}px)) ` +
        `translateZ(${-depth * width * ramp}px) rotateY(${-tilt}deg)`;
      // Une carte saute de l'autre côté à mi-tour : elle doit avoir disparu avant.
      const edge = loop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
      card.style.opacity = String(Math.max(0, 1 - fade * distance) * edge);
      card.style.zIndex = String(100 - Math.round(distance));
    });
  }, [count, depth, fade, falloff, gap, loop, rotate]);

  const settle = React.useCallback(
    (target: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      targetRef.current = target;
      setSelected(indexAt(target));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        posRef.current = target;
        paint();
        return;
      }
      const step = () => {
        const remaining = target - posRef.current;
        if (Math.abs(remaining) < 0.0004) {
          posRef.current = target;
          paint();
          rafRef.current = null;
          return;
        }
        posRef.current += remaining * 0.16;
        paint();
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [indexAt, paint],
  );

  const clamp = React.useCallback((pos: number) => (loop ? pos : Math.max(0, Math.min(count - 1, pos))), [count, loop]);

  const goTo = React.useCallback(
    (index: number) => {
      const target = loop ? index + Math.round((targetRef.current - index) / count) * count : index;
      settle(clamp(target));
    },
    [clamp, count, loop, settle],
  );

  const nudge = React.useCallback((by: number) => settle(clamp(Math.round(targetRef.current) + by)), [clamp, settle]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    targetRef.current = posRef.current;
    dragRef.current = { id: event.pointerId, x: event.clientX, pos: posRef.current, v: 0, t: performance.now() };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const pitch = widthRef.current * (1 + gap);
    if (!pitch) return;
    const now = performance.now();
    const previous = posRef.current;
    posRef.current = clamp(drag.pos - (event.clientX - drag.x) / pitch);
    drag.v = ((posRef.current - previous) / Math.max(now - drag.t, 1)) * 1000;
    drag.t = now;
    const index = indexAt(posRef.current);
    if (index !== selected) setSelected(index);
    paint();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    // Un lancer emporte au plus deux cartes.
    const carried = Math.max(-2, Math.min(2, drag.v * 0.18));
    settle(clamp(Math.round(posRef.current + carried)));
  };

  // La largeur d'une carte pilote tout : on ne la mesure que quand la boîte change.
  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paint]);

  React.useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const active = slides[selected];
  const navClass =
    "absolute top-1/2 z-[200] inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md border border-encre/15 bg-craie/85 text-encre backdrop-blur-sm transition-colors hover:bg-craie";

  return (
    <div
      className={cn("w-full", className)}
      style={{ ["--cf-card" as string]: cardWidth }}
      role="region"
      aria-roledescription="carrousel"
      aria-label={labels.region}
    >
      <div className="relative">
        <div
          ref={frameRef}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
          }}
          className="cursor-grab overflow-hidden rounded-md py-10 outline-none focus-visible:ring-2 focus-visible:ring-drapeau active:cursor-grabbing"
          style={{ perspective: `calc(var(--cf-card) * ${perspective})`, touchAction: "pan-y" }}
        >
          <div className="relative select-none" style={{ height: "var(--cf-card)", transformStyle: "preserve-3d" }}>
            {slides.map((slide, index) => (
              <div
                key={slide.src}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                role="group"
                aria-roledescription="diapositive"
                aria-label={`${index + 1} ${labels.of} ${count}`}
                className={cn(
                  "absolute top-0 left-1/2 aspect-square overflow-hidden rounded-lg bg-sable shadow-[0_24px_50px_-24px_rgb(15_42_29/0.5)] will-change-transform",
                  cardClassName,
                )}
                style={{ width: "var(--cf-card)" }}
              >
                <Image src={slide.src} alt={slide.alt} fill sizes={imageSizes} draggable={false} className="select-none object-cover" />
              </div>
            ))}
          </div>
        </div>

        {showNavigation && (
          <>
            <button type="button" aria-label={labels.previous} onClick={() => nudge(-1)} className={cn(navClass, "left-3")}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label={labels.next} onClick={() => nudge(1)} className={cn(navClass, "right-3")}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>

      {showCaption && active?.title && (
        <div key={selected} className="mt-2 flex animate-[apparition_300ms_ease-out] flex-col items-center px-6" aria-live="polite">
          <p className="font-titre text-[26px] leading-tight text-encre">{active.title}</p>
          {active.subtitle && <p className="mt-1 text-[15px] text-ardoise">{active.subtitle}</p>}
          {active.meta && active.meta.length > 0 && (
            <dl className="mt-10 w-full max-w-[230px] text-[14px]">
              {active.meta.map((row) => (
                <div key={row.label} className="flex justify-between py-[5px]">
                  <dt className="text-ardoise">{row.label}</dt>
                  <dd className="font-medium text-encre">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}

      {showPagination && (
        <div className="mt-4 flex items-center justify-center">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`${labels.goTo} ${index + 1}`}
              aria-current={index === selected}
              onClick={() => goTo(index)}
              className="group inline-flex size-11 items-center justify-center"
            >
              <span
                className={cn(
                  "h-1 rounded-sm bg-encre transition-[width,opacity] duration-200",
                  index === selected ? "w-6 opacity-100" : "w-3 opacity-30 group-hover:opacity-60",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
