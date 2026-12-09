"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";

/** Une photo par étape, dans l'ordre des étapes (photos Unsplash, voir docs/licences.md). */
const PHOTOS = [
  { src: "/images/galerie/backswing.jpg", alt: "Golfeur en montée de swing sur un fairway ensoleillé", position: "object-[40%_50%]" },
  { src: "/images/galerie/fers.jpg", alt: "Têtes de fers et de wedges rangées dans un sac", position: "object-center" },
  { src: "/images/galerie/coucher-soleil.jpg", alt: "Golfeuse en fin de swing au coucher du soleil, son sac posé à côté", position: "object-[50%_60%]" },
];

const deuxChiffres = (n: number) => String(n).padStart(2, "0");

/**
 * Récit en trois étapes. Sur grand écran, la photo reste fixe à gauche et se remplace
 * par un volet quand l'étape suivante passe au centre de l'écran.
 */
export function Experience({ numero, total }: { numero: number; total: number }) {
  const { experience } = TEXTES;
  const [active, setActive] = useState(0);
  const etapes = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) setActive(Number((entree.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    etapes.current.forEach((etape) => etape && observateur.observe(etape));
    return () => observateur.disconnect();
  }, []);

  return (
    <section id="experience" data-trou aria-labelledby="experience-titre" className="sur-sombre relative bg-pin py-16 text-craie md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <EnTeteSection id="experience" numero={numero} total={total} titre={experience.titre} intro={experience.intro} surSombre />

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Photo fixe (grand écran) : les trois photos sont superposées, la photo active se dévoile. */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 h-[calc(100svh-9rem)] max-h-[760px] overflow-hidden rounded-lg bg-pin-clair">
              {PHOTOS.map((photo, index) => (
                <div
                  key={photo.src}
                  aria-hidden={index !== active}
                  className={cn(
                    "absolute inset-0 transition-[clip-path] duration-[900ms] ease-(--ease-golf)",
                    index === active ? "[clip-path:inset(0_0_0_0)]" : index > active ? "[clip-path:inset(100%_0_0_0)]" : "[clip-path:inset(0_0_0_0)]",
                  )}
                  style={{ zIndex: index }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={85}
                    sizes="50vw"
                    className={cn(
                      "object-cover transition-transform duration-[1400ms] ease-(--ease-golf)",
                      photo.position,
                      index === active ? "scale-100" : "scale-110",
                    )}
                  />
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5">
                <p className="rounded-md bg-pin px-3 py-2 text-[14px] text-sable">
                  {experience.etapes[active].detail}
                </p>
                <p className="chiffres rounded-md bg-pin px-4 py-2 font-titre text-[44px] leading-none text-craie" aria-hidden="true">
                  {deuxChiffres(active + 1)}
                  <span className="text-[24px] text-craie/50"> / {deuxChiffres(experience.etapes.length)}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Étapes : chacune occupe une hauteur d'écran sur grand écran ; la ligne d'or suit l'étape active. */}
          <ol className="relative lg:col-span-6">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 hidden w-px bg-craie/15 lg:block" />
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 hidden w-px bg-sable transition-[height] duration-700 ease-(--ease-golf) lg:block"
              style={{ height: `${((active + 1) / experience.etapes.length) * 100}%` }}
            />
            {experience.etapes.map((etape, index) => (
              <li
                key={etape.titre}
                ref={(element) => {
                  etapes.current[index] = element;
                }}
                data-index={index}
                className={cn(
                  "flex flex-col justify-center pb-12 transition-opacity duration-500 lg:min-h-[78svh] lg:pb-0 lg:pl-12",
                  index === active ? "lg:opacity-100" : "lg:opacity-35",
                )}
              >
                <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-lg lg:hidden">
                  <Image src={PHOTOS[index].src} alt={PHOTOS[index].alt} fill quality={85} sizes="100vw" className={cn("object-cover", PHOTOS[index].position)} />
                </div>
                <p className="libelle text-sable">
                  {experience.etape} {deuxChiffres(index + 1)}
                </p>
                <h3 className="mt-4 font-titre text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.02] tracking-[-0.02em]">{etape.titre}</h3>
                <p className="mt-5 max-w-md text-[18px] leading-relaxed text-craie/80">{etape.texte}</p>
                <p className="mt-6 text-[15px] text-mousse lg:hidden">{etape.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
