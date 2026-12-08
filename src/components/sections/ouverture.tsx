"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { APropos } from "@/components/sections/a-propos";
import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { LienBouton } from "@/components/ui/lien-bouton";
import { StatutOuverture } from "@/components/ui/statut-ouverture";
import { VideoFond } from "@/components/ui/video-fond";
import { TEXTES } from "@/contenu/fr";
import type { PlageHoraire } from "@/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REQUETE_CINEMA = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
/** Cadre final de la vidéo : un portrait à gauche, qui devient la photo du magasin. */
const CADRE_FINAL = "inset(17% 52% 9% 6% round 8px)";

interface OuvertureProps {
  numeroAPropos: number;
  total: number;
  horaires: PlageHoraire[];
}

/** Trous 01 et 02 : la vidéo du swing plein écran se resserre en cadre quand on défile. */
export function Ouverture({ numeroAPropos, total, horaires }: OuvertureProps) {
  const conteneurRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(REQUETE_CINEMA, () => {
        const chronologie = gsap.timeline({
          scrollTrigger: { trigger: conteneurRef.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        chronologie
          .fromTo("[data-media]", { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: CADRE_FINAL, ease: "none", duration: 0.6 }, 0)
          .to("[data-hero-texte]", { autoAlpha: 0, y: -48, ease: "power1.in", duration: 0.25 }, 0)
          .to("[data-voile]", { opacity: 0.15, ease: "none", duration: 0.5 }, 0)
          .fromTo("[data-a-propos]", { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.3 }, 0.42);
      });
    },
    { scope: conteneurRef },
  );

  return (
    <div ref={conteneurRef} className="relative cinema:h-[190vh]">
      <span id="accueil" data-trou className="absolute top-0" />
      <span id="a-propos" data-trou className="absolute top-[100svh] cinema:top-[70vh]" />

      <div className="relative cinema:sticky cinema:top-0 cinema:h-dvh cinema:overflow-hidden">
        <CourbesNiveau className="absolute inset-0 hidden size-full text-fairway/15 cinema:block" />

        <section aria-labelledby="hero-titre" className="relative h-svh min-h-[560px] cinema:absolute cinema:inset-0 cinema:h-auto">
          <div data-media className="absolute inset-0 overflow-hidden bg-pin">
            <VideoFond
              sources={[
                { src: "/videos/swing-1280.mp4", media: "(max-width: 767px)" },
                { src: "/videos/swing-1920.mp4" },
              ]}
              affiche="/videos/swing-affiche.webp"
              className="object-[30%_50%] md:object-center"
              classeBouton="right-5 bottom-5 md:right-10 md:bottom-10"
            />
            <div data-voile aria-hidden="true" className="absolute inset-0 bg-pin/45" />
          </div>

          <div data-hero-texte className="sur-sombre absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-24 text-craie md:px-10 md:pb-28">
            <p className="libelle text-sable">{TEXTES.hero.surtitre}</p>
            <h1 id="hero-titre" className="mt-5 font-titre text-[clamp(2.6rem,7.4vw,7rem)] leading-[0.95] tracking-[-0.025em]">
              {TEXTES.hero.titre.map((ligne, index) => (
                // Sur mobile, les lignes s'enchaînent pour éviter un mot isolé ; découpe fixe sur grand écran.
                <span key={ligne} className="md:block">
                  {index === TEXTES.hero.titre.length - 1 ? <em className="italic">{ligne}</em> : `${ligne} `}
                </span>
              ))}
            </h1>
            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-md">
                <p className="text-[17px] text-craie/85 md:text-[18px]">{TEXTES.hero.appui}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <LienBouton href="#contact" variante="principal-sombre" avecFleche>
                    {TEXTES.navigation.boutonPrincipal}
                  </LienBouton>
                  <LienBouton href="#categories" variante="contour-sombre">
                    {TEXTES.hero.lienSecondaire}
                  </LienBouton>
                </div>
              </div>
              <div className="hidden border-t border-craie/30 pt-4 md:block md:min-w-64">
                <p className="chiffres text-[15px] tracking-wide text-sable">{TEXTES.hero.carte.join(" · ")}</p>
                <StatutOuverture horaires={horaires} className="mt-2 text-craie" />
              </div>
            </div>
          </div>
        </section>

        <div data-a-propos className="cinema:invisible cinema:absolute cinema:top-[17%] cinema:right-[6%] cinema:w-[38%]">
          <APropos numero={numeroAPropos} total={total} />
        </div>
      </div>
    </div>
  );
}
