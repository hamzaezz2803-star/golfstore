"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { TEXTES } from "@/contenu/fr";
import { basculerTheme, CLE_THEME, type Theme } from "@/lib/metier/theme";
import { cn } from "@/lib/utils";

const racine = () => document.documentElement;
const lireTheme = (): Theme => (racine().classList.contains("dark") ? "dark" : "light");

/** Suit la classe de <html>, posée avant l'affichage par le script de thème du layout. */
function abonner(rappel: () => void) {
  const observateur = new MutationObserver(rappel);
  observateur.observe(racine(), { attributes: true, attributeFilter: ["class"] });
  return () => observateur.disconnect();
}

function appliquerTheme(theme: Theme) {
  racine().classList.remove("dark", "light");
  racine().classList.add(theme);
  racine().style.colorScheme = theme;
  try {
    localStorage.setItem(CLE_THEME, theme);
  } catch {
    // Stockage indisponible (navigation privée stricte) : le thème vaut pour cette page seulement.
  }
}

/** Bouton clair / sombre. Côté serveur, le thème est inconnu : l'icône n'apparaît qu'une fois dans le navigateur. */
export function BoutonTheme({ className }: { className?: string }) {
  const theme = useSyncExternalStore(abonner, lireTheme, () => null);
  const { theme: textes } = TEXTES;
  const libelle = theme === "dark" ? textes.versClair : textes.versSombre;

  return (
    <button
      type="button"
      onClick={() => theme && appliquerTheme(basculerTheme(theme))}
      aria-label={libelle}
      title={libelle}
      className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-current/30 transition-colors hover:border-current", className)}
    >
      {theme === "dark" ? <Sun aria-hidden="true" className="size-[18px]" /> : theme === "light" ? <Moon aria-hidden="true" className="size-[18px]" /> : null}
    </button>
  );
}
