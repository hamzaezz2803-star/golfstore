import type { LigneSac } from "@/lib/metier/sac";

export interface NiveauJoueur {
  id: string;
  nom: string;
  accroche: string;
  clubs: LigneSac[];
  balle: string;
  conseil: string;
}

/** Compositions de sac indicatives, par niveau : repères généraux à affiner avec l'équipe en magasin. */
const NIVEAUX: NiveauJoueur[] = [
  {
    id: "debutant",
    nom: "Je débute",
    accroche: "Une demi-série pour apprendre",
    clubs: [
      { nom: "Bois 5", nombre: 1 },
      { nom: "Hybride", nombre: 1 },
      { nom: "Fers 6 et 8", nombre: 2 },
      { nom: "Pitching wedge", nombre: 1 },
      { nom: "Sand wedge", nombre: 1 },
      { nom: "Putter", nombre: 1 },
    ],
    balle: "Balle deux pièces, douce et résistante",
    conseil: "Moins de clubs, c'est moins de choix à faire et un geste qui se régularise plus vite.",
  },
  {
    id: "regulier",
    nom: "Je joue souvent",
    accroche: "Un sac complet et tolérant",
    clubs: [
      { nom: "Driver", nombre: 1 },
      { nom: "Bois 3", nombre: 1 },
      { nom: "Hybride", nombre: 1 },
      { nom: "Fers 5 à 9", nombre: 5 },
      { nom: "Pitching wedge", nombre: 1 },
      { nom: "Sand wedge", nombre: 1 },
      { nom: "Putter", nombre: 1 },
    ],
    balle: "Balle deux ou trois pièces, selon votre vitesse de swing",
    conseil: "Des fers à cavité arrière pardonnent mieux les coups pris hors du centre de la face.",
  },
  {
    id: "competition",
    nom: "Je joue en compétition",
    accroche: "Les 14 clubs, réglés au mètre",
    clubs: [
      { nom: "Driver", nombre: 1 },
      { nom: "Bois 3", nombre: 1 },
      { nom: "Hybride", nombre: 1 },
      { nom: "Fers 4 à 9", nombre: 6 },
      { nom: "Pitching wedge", nombre: 1 },
      { nom: "Wedges 52°, 56° et 60°", nombre: 3 },
      { nom: "Putter", nombre: 1 },
    ],
    balle: "Balle multicouche à enveloppe uréthane, pour le contrôle autour du green",
    conseil: "Les écarts de loft entre wedges se choisissent d'après vos distances réelles, pas d'après un catalogue.",
  },
];

export function obtenirNiveaux(): NiveauJoueur[] {
  return NIVEAUX;
}
