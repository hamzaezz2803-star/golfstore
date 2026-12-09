"use client";

import { useState } from "react";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TEXTES } from "@/contenu/fr";
import type { NiveauJoueur } from "@/lib/donnees/guide-sac";
import { calculerBilanSac } from "@/lib/metier/sac";
import { cn } from "@/lib/utils";

/** Hauteur de chaque tige dans le sac (en %), du driver au putter : un sac vu de face. */
const HAUTEURS_TIGES = [100, 94, 90, 86, 82, 79, 76, 73, 70, 68, 66, 64, 62, 88];

interface GuideSacProps {
  niveaux: NiveauJoueur[];
  numero: number;
  total: number;
}

/** Guide interactif : un profil de joueur, et le sac conseillé qui se remplit sous les yeux. */
export function GuideSac({ niveaux, numero, total }: GuideSacProps) {
  const { guide } = TEXTES;
  const [idNiveau, setIdNiveau] = useState(niveaux[1]?.id ?? niveaux[0].id);
  const niveau = niveaux.find((n) => n.id === idNiveau) ?? niveaux[0];
  const bilan = calculerBilanSac(niveau.clubs);

  return (
    <section id="guide" data-trou aria-labelledby="guide-titre" className="py-16 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <EnTeteSection id="guide" numero={numero} total={total} titre={guide.titre} intro={guide.intro} />

          <fieldset className="mt-10">
            <legend className="libelle mb-4 text-ardoise">{guide.profil}</legend>
            <div className="flex flex-col gap-3">
              {niveaux.map((n, index) => (
                <label
                  key={n.id}
                  className={cn(
                    "group flex min-h-16 cursor-pointer items-center gap-5 rounded-lg border px-5 py-4 transition-colors duration-200",
                    "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-drapeau",
                    n.id === idNiveau ? "sur-sombre border-pin bg-pin text-craie" : "border-encre/15 hover:border-encre/40",
                  )}
                >
                  <input type="radio" name="niveau" value={n.id} checked={n.id === idNiveau} onChange={() => setIdNiveau(n.id)} className="sr-only" />
                  <span className={cn("chiffres text-[15px]", n.id === idNiveau ? "text-sable" : "text-drapeau")}>{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex flex-col">
                    <span className="font-titre text-[22px] leading-tight">{n.nom}</span>
                    <span className={cn("text-[15px]", n.id === idNiveau ? "text-craie/75" : "text-ardoise")}>{n.accroche}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Le sac : 14 tiges, celles occupées passent à l'or, une à une. */}
        <div className="sur-sombre rounded-lg bg-pin p-6 text-craie md:p-10 lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p aria-live="polite">
              <span className="chiffres font-titre text-[clamp(4rem,9vw,7rem)] leading-[0.85]">{bilan.total}</span>{" "}
              <span className="text-[18px]">{guide.clubs}</span>
              <span className="block text-[15px] text-craie/70">
                {guide.surMax} · {bilan.placesLibres} {guide.placesLibres}
              </span>
            </p>
            <div aria-hidden="true" className="flex h-36 items-end gap-1.5 md:h-44 md:gap-2">
              {bilan.cases.map((occupee, index) => (
                <span
                  key={index}
                  className={cn(
                    "relative w-2 rounded-t-sm transition-colors duration-300 md:w-2.5",
                    occupee ? "bg-sable" : "bg-craie/12",
                  )}
                  style={{ height: `${HAUTEURS_TIGES[index]}%`, transitionDelay: `${index * 40}ms` }}
                >
                  <span className={cn("absolute -top-1.5 left-1/2 h-2 w-3.5 -translate-x-1/2 rounded-sm transition-colors duration-300 md:w-4", occupee ? "bg-sable" : "bg-craie/12")} style={{ transitionDelay: `${index * 40}ms` }} />
                </span>
              ))}
            </div>
          </div>

          <div key={niveau.id} className="apparition-guide mt-10 grid gap-8 border-t border-craie/15 pt-8 md:grid-cols-2">
            <div>
              <h3 className="libelle text-sable">{guide.composition}</h3>
              <ul className="mt-4">
                {niveau.clubs.map((ligne) => (
                  <li key={ligne.nom} className="flex items-baseline justify-between gap-4 border-b border-craie/10 py-2.5">
                    <span>{ligne.nom}</span>
                    <span className="chiffres text-sable">× {ligne.nombre}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="libelle text-sable">{guide.balle}</h3>
                <p className="mt-3 text-craie/85">{niveau.balle}</p>
              </div>
              <div>
                <h3 className="libelle text-sable">{guide.conseil}</h3>
                <p className="mt-3 font-titre text-[22px] leading-snug italic">{niveau.conseil}</p>
              </div>
              <LienBouton href="#contact" variante="contour-sombre" className="mt-auto self-start" avecFleche>
                {guide.cta}
              </LienBouton>
            </div>
          </div>
          <p className="mt-8 text-[14px] text-craie/60">{guide.reglement}</p>
        </div>
      </div>
    </section>
  );
}
