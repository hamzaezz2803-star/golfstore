import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TEXTES } from "@/contenu/fr";

export default function PageIntrouvable() {
  const { introuvable } = TEXTES;
  return (
    <section className="sur-sombre relative flex min-h-dvh items-center overflow-hidden bg-pin text-craie">
      <CourbesNiveau className="absolute inset-0 size-full text-mousse/15" graine={9} />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <p className="chiffres text-[clamp(6rem,20vw,14rem)] leading-none text-mousse">404</p>
        <h1 className="mt-4 font-titre text-[clamp(2.5rem,6vw,5rem)] leading-none italic">{introuvable.titre}</h1>
        <p className="mt-6 max-w-md text-craie/80">{introuvable.texte}</p>
        <LienBouton href="/" variante="principal-sombre" className="mt-10" avecFleche>
          {introuvable.retour}
        </LienBouton>
      </div>
    </section>
  );
}
