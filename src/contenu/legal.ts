/**
 * Structure des pages légales. Le contenu réel doit décrire le vrai service
 * (sous-traitants, hébergeur, données collectées) et être relu avant la mise en ligne.
 */
export interface PageLegale {
  titre: string;
  description: string;
  sections: { titre: string; texte: string }[];
}

const A_REDIGER = "Contenu à rédiger et à faire relire avant la mise en ligne.";

export const PAGES_LEGALES = {
  mentionsLegales: {
    titre: "Mentions légales",
    description: "Éditeur du site, hébergeur et informations sur l'entreprise.",
    sections: [
      { titre: "Éditeur du site", texte: "Raison sociale, adresse du siège, ICE, RC, e-mail et téléphone de contact. " + A_REDIGER },
      { titre: "Hébergement", texte: "Nom et adresse de l'hébergeur du site. " + A_REDIGER },
      { titre: "Crédits", texte: "Photographies sous licence Unsplash et vidéos sous licence libre ; la liste complète figure dans le dossier du projet." },
    ],
  },
  conditions: {
    titre: "Conditions d'utilisation",
    description: "Règles d'utilisation du site vitrine.",
    sections: [
      { titre: "Objet du site", texte: "Ce site présente le magasin et ses produits. Aucune vente n'y est réalisée : les produits se demandent et s'achètent en magasin." },
      { titre: "Informations sur les produits", texte: "Disponibilités, prix et caractéristiques sont à confirmer en magasin. " + A_REDIGER },
    ],
  },
  confidentialite: {
    titre: "Politique de confidentialité",
    description: "Données personnelles et loi 09-08.",
    sections: [
      { titre: "Données collectées", texte: "Le site ne comporte pas de formulaire. Un message envoyé sur WhatsApp est traité par WhatsApp selon ses propres conditions. " + A_REDIGER },
      { titre: "Vos droits", texte: "Droits d'accès, de rectification et d'opposition (loi 09-08), contact du responsable du traitement et déclaration à la CNDP si nécessaire. " + A_REDIGER },
    ],
  },
  cookies: {
    titre: "Politique de cookies",
    description: "Cookies utilisés par le site.",
    sections: [
      { titre: "Cookies utilisés", texte: "Le site n'utilise aucun cookie de mesure d'audience ni de publicité. La carte de la page d'accueil (MapLibre, fonds de carte CARTO et données OpenStreetMap) ne dépose aucun cookie : seules les images du plan sont chargées depuis les serveurs de CARTO. Aucun bandeau de consentement n'est donc nécessaire." },
      { titre: "Évolutions", texte: "Si un outil de mesure d'audience est ajouté, un bandeau avec « Accepter » et « Refuser » de même importance sera mis en place." },
    ],
  },
} satisfies Record<string, PageLegale>;
