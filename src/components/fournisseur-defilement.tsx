"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENEMENT_FIN_INTRO } from "@/components/ecran-chargement";

gsap.registerPlugin(ScrollTrigger);

const MARGE_REVELATION = "0px 0px -12% 0px";

/** Révèle une seule fois chaque élément `.revele` quand il entre à l'écran. */
function observerRevelations() {
  const observateur = new IntersectionObserver(
    (entrees) => {
      for (const entree of entrees) {
        if (!entree.isIntersecting) continue;
        entree.target.setAttribute("data-visible", "true");
        observateur.unobserve(entree.target);
      }
    },
    { rootMargin: MARGE_REVELATION },
  );
  document.querySelectorAll(".revele").forEach((element) => observateur.observe(element));
  return () => observateur.disconnect();
}

/** Défilement doux (Lenis) relié à GSAP, désactivé si le visiteur réduit les animations. */
function demarrerDefilementDoux() {
  const lenis = new Lenis({ anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  const avancer = (temps: number) => lenis.raf(temps * 1000);
  gsap.ticker.add(avancer);
  gsap.ticker.lagSmoothing(0);

  // Pas de défilement pendant l'écran de chargement ; on recalcule les déclencheurs ensuite.
  const finIntro = () => {
    lenis.start();
    ScrollTrigger.refresh();
  };
  if (document.documentElement.dataset.intro === "oui") lenis.stop();
  window.addEventListener(EVENEMENT_FIN_INTRO, finIntro);

  return () => {
    window.removeEventListener(EVENEMENT_FIN_INTRO, finIntro);
    gsap.ticker.remove(avancer);
    lenis.destroy();
  };
}

export function FournisseurDefilement({ children }: { children: ReactNode }) {
  useEffect(() => {
    const arreterRevelations = observerRevelations();
    const reduireAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const arreterDefilement = reduireAnimations ? undefined : demarrerDefilementDoux();
    return () => {
      arreterRevelations();
      arreterDefilement?.();
    };
  }, []);

  return children;
}
