import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { EcranChargement } from "@/components/ecran-chargement";
import { FournisseurDefilement } from "@/components/fournisseur-defilement";
import { Entete } from "@/components/sections/entete";
import { PiedDePage } from "@/components/sections/pied-de-page";
import { ScriptEnLigne } from "@/components/ui/script-en-ligne";
import { TEXTES } from "@/contenu/fr";
import { INTRO_CLE_SESSION, INTRO_SECOURS_MS } from "@/lib/constantes";
import { CLE_THEME } from "@/lib/metier/theme";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  // Adresse publique du site (domaine réel en production), définie dans .env.
  metadataBase: new URL(process.env.URL_SITE ?? "http://localhost:3000"),
  title: { default: TEXTES.meta.titre, template: "%s · Pro Golf Bouskoura" },
  description: TEXTES.meta.description,
  openGraph: {
    title: TEXTES.meta.titre,
    description: TEXTES.meta.description,
    locale: "fr_MA",
    type: "website",
    images: [{ url: "/videos/swing-affiche.webp", width: 1920, height: 1012 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#123d2b",
};

/**
 * Décide avant le premier affichage si l'écran de chargement apparaît :
 * une fois par session, jamais si le visiteur réduit les animations.
 */
const SCRIPT_INTRO = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("${INTRO_CLE_SESSION}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="non";return}d.dataset.intro="oui";setTimeout(function(){if(d.dataset.intro==="oui")d.dataset.intro="fini"},${INTRO_SECOURS_MS})}catch(e){d.dataset.intro="non"}})()`;

/** Pose la classe de thème (clair ou sombre) sur <html> avant le premier affichage, sans flash. */
const SCRIPT_THEME = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("${CLE_THEME}")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.classList.add(t);d.style.colorScheme=t})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${newsreader.variable} ${archivo.variable}`}>
      <body className="min-h-dvh bg-craie text-encre">
        <ScriptEnLigne code={SCRIPT_THEME} />
        <ScriptEnLigne code={SCRIPT_INTRO} />
        <EcranChargement />
        <a
          href="#contenu"
          className="sr-only z-[200] rounded-md bg-encre px-4 py-3 text-craie focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {TEXTES.commun.allerAuContenu}
        </a>
        <FournisseurDefilement>
          <Entete />
          <main id="contenu">{children}</main>
          <PiedDePage />
        </FournisseurDefilement>
      </body>
    </html>
  );
}
