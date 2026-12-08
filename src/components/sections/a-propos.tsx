import Image from "next/image";
import { Etiquette } from "@/components/ui/etiquette";
import { NumeroTrou } from "@/components/ui/numero-trou";
import { TEXTES } from "@/contenu/fr";

/**
 * Trou 02. Sur grand écran, il apparaît à droite du cadre vidéo (voir Ouverture) ;
 * sur mobile, il suit le hero avec sa propre photo.
 */
export function APropos({ numero, total }: { numero: number; total: number }) {
  const { aPropos, commun } = TEXTES;
  return (
    <section aria-labelledby="a-propos-titre" className="px-5 py-20 md:px-10 cinema:p-0">
      <NumeroTrou numero={numero} total={total} libelle={aPropos.titre} />
      <h2 id="a-propos-titre" className="titre-section mt-6">
        {aPropos.titre}
      </h2>

      <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-lg cinema:hidden">
        <Image
          src="/images/parcours/finish-pro.jpg"
          alt="Golfeur en fin de swing sur le fairway, ciel nuageux"
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover object-[62%_40%]"
        />
      </div>

      <blockquote className="mt-10 border-l-2 border-drapeau pl-5 font-titre text-[26px] leading-[1.2] italic md:text-[30px]">
        {aPropos.citation}
      </blockquote>
      <div className="mt-8 flex max-w-prose flex-col gap-4 text-ardoise">
        <p>{aPropos.paragraphes[0]}</p>
        <p>
          {aPropos.paragraphes[1]} <Etiquette texte={commun.aCompleter} className="ml-1 align-middle" />
        </p>
      </div>
    </section>
  );
}
