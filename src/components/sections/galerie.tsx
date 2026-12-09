import Image from "next/image";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { Etiquette } from "@/components/ui/etiquette";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";
import type { PhotoGalerie } from "@/types";

interface GalerieProps {
  photos: PhotoGalerie[];
  numero: number;
  total: number;
}

/**
 * Place et forme de chaque photo dans la mosaïque, dans l'ordre des photos.
 * Les zones (a à h) sont dessinées dans globals.css (.mosaique).
 */
const TUILES = [
  { zone: "a", forme: "rounded-lg", tailles: "(max-width: 767px) 100vw, 66vw" },
  { zone: "b", forme: "rounded-t-full rounded-b-lg", tailles: "(max-width: 767px) 50vw, 33vw" },
  { zone: "c", forme: "rounded-full size-[min(100cqw,100cqh)]", tailles: "(max-width: 767px) 50vw, 33vw" },
  { zone: "d", forme: "rounded-lg", tailles: "(max-width: 767px) 50vw, 33vw" },
  { zone: "e", forme: "rounded-lg rounded-tl-[45%]", tailles: "(max-width: 767px) 50vw, 33vw" },
  { zone: "f", forme: "rounded-lg", tailles: "(max-width: 767px) 100vw, 66vw" },
  { zone: "g", forme: "rounded-[50%_50%_50%_8px]", tailles: "(max-width: 767px) 50vw, 33vw" },
  { zone: "h", forme: "rounded-lg", tailles: "(max-width: 767px) 100vw, 66vw" },
] as const;

/** Trou de la galerie : mosaïque de photos aux formes variées (arche, cercle, goutte, rectangles). */
export function Galerie({ photos, numero, total }: GalerieProps) {
  const { galerie } = TEXTES;
  return (
    <section id="galerie" data-trou aria-labelledby="galerie-titre" className="bg-sable/40 py-16 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <EnTeteSection id="galerie" numero={numero} total={total} titre={galerie.titre} intro={galerie.intro} />
          <Etiquette texte={TEXTES.commun.exemple} />
        </div>
        <ul className="mosaique mt-12 md:mt-16">
          {photos.slice(0, TUILES.length).map((photo, index) => {
            const tuile = TUILES[index];
            return (
              <li key={photo.src} style={{ gridArea: tuile.zone, containerType: "size" }} className="revele flex min-h-0 items-center justify-center">
                <figure className={cn("group relative isolate h-full w-full overflow-hidden bg-pin/10", tuile.forme)}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={85}
                    sizes={tuile.tailles}
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                  <figcaption className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-craie/90 px-3 py-1.5 text-[14px] whitespace-nowrap text-encre">
                    {photo.legende}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
