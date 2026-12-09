export type Theme = "light" | "dark";

/** Clé du choix de thème dans le stockage local du navigateur. */
export const CLE_THEME = "golfstore-theme";

/** Le choix enregistré du visiteur l'emporte ; sans choix valide, on suit le réglage de l'appareil. */
export function resoudreTheme(choixEnregistre: string | null, appareilSombre: boolean): Theme {
  if (choixEnregistre === "dark" || choixEnregistre === "light") return choixEnregistre;
  return appareilSombre ? "dark" : "light";
}

export function basculerTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}
