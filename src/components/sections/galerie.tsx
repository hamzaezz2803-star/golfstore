import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { TEXTES } from "@/contenu/fr";
import type { PhotoGalerie } from "@/types";

interface GalerieProps {
  photos: PhotoGalerie[];
  numero: number;
  total: number;
}

/** Trou de la galerie : carrousel coverflow, glisser, flèches ou clavier. */
export function Galerie({ photos, numero, total }: GalerieProps) {
  const { galerie } = TEXTES;
  return (
    <section id="galerie" data-trou aria-labelledby="galerie-titre" className="overflow-hidden bg-sable/40 py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <EnTeteSection id="galerie" numero={numero} total={total} titre={galerie.titre} intro={galerie.intro} />
      </div>
      <div className="mt-8 md:mt-12">
        <CoverflowCarousel
          slides={photos.map((photo) => ({ src: photo.src, alt: photo.alt, title: photo.legende }))}
          labels={{ region: galerie.carrousel, previous: galerie.precedent, next: galerie.suivant, goTo: galerie.allerA, of: galerie.sur }}
          cardWidth="clamp(200px, 30vw, 420px)"
          imageSizes="(max-width: 767px) 60vw, 420px"
          showCaption
          showNavigation
          showPagination
        />
      </div>
    </section>
  );
}
