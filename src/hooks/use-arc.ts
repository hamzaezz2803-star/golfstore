"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ARC_DUREE_LANCER_MS,
  ARC_RESSORT,
  ARC_SEUIL_ARRET,
  ARC_SEUIL_CLIC_PX,
  LARGEUR_MOBILE_PX,
} from "@/lib/constantes";
import { calculerPlacementCarte, distanceSurAnneau, ecartsArc, indexProduitPourPosition } from "@/lib/metier/arc";

const VITESSE_INTRO = 0.012;
const LANCER_MAX = 2;

interface Glisser {
  xDepart: number;
  positionDepart: number;
  carte: number | null;
  vitesse: number;
  dernierX: number;
  dernierTemps: number;
  distanceMax: number;
}

/**
 * Moteur de l'arc (préfixe « use » imposé par React) : position animée, glisser / lancer, clic sur une carte.
 * Écrit directement les styles des cartes (60 images par seconde) sans rendu React.
 * `nombreProduits` produits sont affichés deux fois pour que l'anneau boucle sans saut.
 */
export function useArc(nombreProduits: number) {
  const total = nombreProduits * 2;
  const sceneRef = useRef<HTMLDivElement>(null);
  const cartesRef = useRef<(HTMLElement | null)[]>([]);
  const etat = useRef({ position: 0, cible: 0, intro: 0, largeur: 0, reduire: false, glisser: null as Glisser | null });
  const [indexAffiche, setIndexAffiche] = useState(0);

  const peindre = useCallback(() => {
    const { position, intro, largeur } = etat.current;
    const estMobile = largeur < LARGEUR_MOBILE_PX;
    const ie = 1 - Math.pow(1 - intro, 3);
    cartesRef.current.forEach((carte, index) => {
      if (!carte) return;
      const p = calculerPlacementCarte(distanceSurAnneau(index, position, total), largeur, estMobile);
      const opacite = p.opacite * ie;
      carte.style.transform = `translate(-50%, -50%) translateX(${p.x * ie}px) perspective(1300px) translateZ(${p.z}px) rotateY(${p.rotationY}deg) scale(${p.echelle * (0.6 + 0.4 * ie)})`;
      carte.style.opacity = String(opacite);
      carte.style.filter = p.flou > 0.05 ? `blur(${p.flou.toFixed(1)}px)` : "";
      carte.style.zIndex = String(p.ordre);
      carte.style.visibility = opacite < 0.01 ? "hidden" : "visible";
    });
  }, [total]);

  const animer = useCallback(() => {
    const e = etat.current;
    if (e.reduire) {
      e.position = e.cible;
      e.intro = 1;
    } else {
      e.intro = Math.min(1, e.intro + VITESSE_INTRO);
      if (!e.glisser) e.position += (e.cible - e.position) * ARC_RESSORT;
    }
    peindre();
    if (!e.glisser && Math.abs(e.cible - e.position) < ARC_SEUIL_ARRET) {
      const index = indexProduitPourPosition(e.cible, nombreProduits);
      setIndexAffiche((avant) => (avant === index ? avant : index));
    }
  }, [nombreProduits, peindre]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    etat.current.reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let image = 0;
    let estVisible = false;
    const boucle = () => {
      animer();
      image = estVisible ? requestAnimationFrame(boucle) : 0;
    };
    const mesure = new ResizeObserver(() => {
      etat.current.largeur = scene.offsetWidth;
      peindre();
    });
    // L'animation ne tourne que lorsque l'arc est à l'écran.
    const visibilite = new IntersectionObserver(([entree]) => {
      estVisible = entree.isIntersecting;
      if (estVisible && !image) image = requestAnimationFrame(boucle);
    });
    mesure.observe(scene);
    visibilite.observe(scene);
    return () => {
      mesure.disconnect();
      visibilite.disconnect();
      cancelAnimationFrame(image);
    };
  }, [animer, peindre]);

  const avancer = useCallback((pas: number) => {
    etat.current.cible = Math.round(etat.current.cible) + pas;
  }, []);

  const pasEnPixels = () => ecartsArc(etat.current.largeur < LARGEUR_MOBILE_PX)[1] * etat.current.largeur || 1;

  const gestionnaires = {
    onPointerDown(evenement: PointerEvent<HTMLDivElement>) {
      const carte = (evenement.target as HTMLElement).closest<HTMLElement>("[data-carte]");
      evenement.currentTarget.setPointerCapture(evenement.pointerId);
      etat.current.glisser = {
        xDepart: evenement.clientX,
        positionDepart: etat.current.position,
        carte: carte ? Number(carte.dataset.carte) : null,
        vitesse: 0,
        dernierX: evenement.clientX,
        dernierTemps: performance.now(),
        distanceMax: 0,
      };
    },
    onPointerMove(evenement: PointerEvent<HTMLDivElement>) {
      const g = etat.current.glisser;
      if (!g) return;
      const maintenant = performance.now();
      const ecart = evenement.clientX - g.xDepart;
      g.distanceMax = Math.max(g.distanceMax, Math.abs(ecart));
      g.vitesse = (evenement.clientX - g.dernierX) / Math.max(1, maintenant - g.dernierTemps) / pasEnPixels();
      g.dernierX = evenement.clientX;
      g.dernierTemps = maintenant;
      etat.current.position = g.positionDepart - ecart / pasEnPixels();
    },
    onPointerUp() {
      const e = etat.current;
      const g = e.glisser;
      if (!g) return;
      e.glisser = null;
      if (g.distanceMax < ARC_SEUIL_CLIC_PX && g.carte !== null) {
        e.cible = Math.round(e.position + distanceSurAnneau(g.carte, e.position, total));
        return;
      }
      const lancer = Math.max(-LANCER_MAX, Math.min(LANCER_MAX, g.vitesse * ARC_DUREE_LANCER_MS));
      e.cible = Math.round(e.position - lancer);
    },
  };

  const enregistrerCarte = (index: number) => (element: HTMLElement | null) => {
    cartesRef.current[index] = element;
  };

  return { sceneRef, enregistrerCarte, gestionnaires, avancer, indexAffiche, total };
}
