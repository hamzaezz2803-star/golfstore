import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { FournisseurDefilement } from "@/components/fournisseur-defilement";
import { Entete } from "@/components/sections/entete";
import { PiedDePage } from "@/components/sections/pied-de-page";
import { TEXTES } from "@/contenu/fr";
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
  title: { default: TEXTES.meta.titre, template: "%s · Golf Store" },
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
  themeColor: "#0f2a1d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${newsreader.variable} ${archivo.variable}`}>
      <body className="min-h-dvh bg-craie text-encre">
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
