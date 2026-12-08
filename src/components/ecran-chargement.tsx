"use client";

import { useEffect, useRef } from "react";
import { Flag } from "lucide-react";
import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { TEXTES } from "@/contenu/fr";
import {
  INTRO_CLE_SESSION,
  INTRO_DISTANCE_DEPART_M,
  INTRO_DUREE_MAX_MS,
  INTRO_DUREE_MIN_MS,
  INTRO_DUREE_SORTIE_MS,
} from "@/lib/constantes";
import { calculerProgression, distanceRestante } from "@/lib/metier/chargement";

export const EVENEMENT_FIN_INTRO = "golfstore:intro-terminee";
const LISSAGE = 0.12;
const DUREE_BALLE_DANS_TROU_MS = 320;

/** La balle tombe dans le trou, puis le rideau se lève sur le site. */
async function sortir(ecran: HTMLElement, balle: HTMLElement) {
  const html = document.documentElement;
  await balle.animate([{ transform: "translateY(-50%) scale(1)" }, { transform: "translateY(-50%) scale(0)" }], {
    duration: DUREE_BALLE_DANS_TROU_MS,
    easing: "cubic-bezier(.5,0,.75,0)",
    fill: "forwards",
  }).finished;
  html.setAttribute("data-intro-sortie", "");
  await ecran.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], {
    duration: INTRO_DUREE_SORTIE_MS,
    easing: "cubic-bezier(.76,0,.24,1)",
    fill: "forwards",
  }).finished;
  html.dataset.intro = "fini";
  html.removeAttribute("data-intro-sortie");
  sessionStorage.setItem(INTRO_CLE_SESSION, "1");
  window.dispatchEvent(new Event(EVENEMENT_FIN_INTRO));
}

/**
 * Écran d'ouverture « départ du trou 1 » : la balle avance vers le drapeau au rythme du vrai chargement.
 * Affiché une fois par session ; le script de `layout.tsx` décide avant le premier affichage.
 */
export function EcranChargement() {
  const ecranRef = useRef<HTMLDivElement>(null);
  const balleRef = useRef<HTMLSpanElement>(null);
  const distanceRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ecran = ecranRef.current;
    const balle = balleRef.current;
    if (!ecran || !balle || document.documentElement.dataset.intro !== "oui") return;

    const debut = performance.now();
    const etat = { policesPretes: false, pagePrete: document.readyState === "complete" };
    document.fonts.ready.then(() => (etat.policesPretes = true));
    const surChargement = () => (etat.pagePrete = true);
    window.addEventListener("load", surChargement, { once: true });

    let affichee = 0;
    let image = 0;
    const boucle = () => {
      const cible = calculerProgression({ ecouleMs: performance.now() - debut, ...etat }, INTRO_DUREE_MIN_MS, INTRO_DUREE_MAX_MS);
      affichee = cible === 1 && affichee > 0.995 ? 1 : affichee + (cible - affichee) * LISSAGE;
      balle.style.left = `calc(${affichee} * (100% - 12px))`;
      if (distanceRef.current) distanceRef.current.textContent = String(distanceRestante(affichee, INTRO_DISTANCE_DEPART_M));
      if (affichee < 1) image = requestAnimationFrame(boucle);
      else sortir(ecran, balle).catch(() => (document.documentElement.dataset.intro = "fini"));
    };
    image = requestAnimationFrame(boucle);

    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("load", surChargement);
    };
  }, []);

  const { chargement } = TEXTES;
  return (
    <div
      ref={ecranRef}
      data-lenis-prevent
      role="status"
      aria-label={chargement.statut}
      className="intro sur-sombre fixed inset-0 z-[300] flex-col justify-between overflow-hidden bg-pin px-5 pt-10 pb-10 text-craie md:px-10 md:pb-14"
    >
      <CourbesNiveau anime graine={3} className="absolute inset-0 size-full text-mousse/25" />

      <p className="intro-apparition libelle relative text-sable">{chargement.surtitre}</p>

      <p aria-hidden="true" className="relative font-titre text-[clamp(3.4rem,12.5vw,12rem)] leading-[0.88] tracking-[-0.04em]">
        <span className="intro-masque">
          <span className="intro-mot">Pro Golf</span>
        </span>
        <br />
        <span className="intro-masque">
          <em className="intro-mot italic text-mousse [animation-delay:120ms]">Bouskoura</em>
        </span>
      </p>

      <div className="intro-apparition relative">
        <div className="chiffres mb-4 flex items-baseline justify-between text-[15px] text-sable">
          <span>{chargement.depart}</span>
          <span>
            {chargement.distance}{" "}
            <span ref={distanceRef} className="inline-block w-[3ch] text-right text-[22px] text-craie">
              {INTRO_DISTANCE_DEPART_M}
            </span>
        <br />
            m
          </span>
        </div>
        <div className="relative flex items-center gap-3">
          <span aria-hidden="true" className="size-2 rounded-full bg-sable" />
          <span className="relative h-px flex-1 bg-craie/30">
            <span
              ref={balleRef}
              aria-hidden="true"
              className="absolute top-1/2 left-0 size-3 -translate-y-1/2 rounded-full bg-craie shadow-[0_0_0_3px_rgb(244_241_232/0.18)]"
            />
          </span>
          <Flag aria-hidden="true" className="size-5 fill-drapeau text-sable" />
        </div>
      </div>
    </div>
  );
}
