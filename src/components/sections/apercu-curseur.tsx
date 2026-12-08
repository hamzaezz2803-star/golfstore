"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Categorie } from "@/types";

const LISSAGE = 0.18;
const DECALAGE_PX = 28;

/**
 * Photo qui suit le pointeur au survol d'une catégorie (souris uniquement).
 * Décorative : la même photo est accessible dans l'accordéon de chaque ligne.
 */
export function ApercuCurseur({ categories, actif }: { categories: Categorie[]; actif: string | null }) {
  const cadreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cible = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let image = 0;

    const suivre = () => {
      position.x += (cible.x - position.x) * LISSAGE;
      position.y += (cible.y - position.y) * LISSAGE;
      cadreRef.current?.style.setProperty("transform", `translate3d(${position.x}px, ${position.y}px, 0)`);
      image = requestAnimationFrame(suivre);
    };
    const surMouvement = (evenement: PointerEvent) => {
      cible.x = evenement.clientX + DECALAGE_PX;
      cible.y = evenement.clientY - DECALAGE_PX * 4;
    };
    window.addEventListener("pointermove", surMouvement, { passive: true });
    image = requestAnimationFrame(suivre);
    return () => {
      window.removeEventListener("pointermove", surMouvement);
      cancelAnimationFrame(image);
    };
  }, []);

  return (
    <div ref={cadreRef} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40 hidden [@media(pointer:fine)]:lg:block">
      <div
        className="relative h-[300px] w-[240px] overflow-hidden rounded-md bg-sable shadow-[0_24px_60px_-28px_rgb(15_42_29/0.55)] transition-[opacity,scale] duration-200 ease-(--ease-golf)"
        style={{ opacity: actif ? 1 : 0, scale: actif ? "1" : "0.85" }}
      >
        {categories.map((categorie) => (
          <Image
            key={categorie.id}
            src={categorie.photo.src}
            alt=""
            fill
            sizes="240px"
            className="object-cover transition-opacity duration-200"
            style={{ opacity: actif === categorie.id ? 1 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}
