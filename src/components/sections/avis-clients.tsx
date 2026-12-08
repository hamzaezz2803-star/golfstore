"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { Etiquette } from "@/components/ui/etiquette";
import { Etoiles } from "@/components/ui/etoiles";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TEXTES } from "@/contenu/fr";
import type { Avis, ResumeAvis } from "@/types";

interface AvisClientsProps {
  resume: ResumeAvis;
  avis: Avis[];
  numero: number;
  total: number;
}

const formaterNote = (note: number) => note.toLocaleString("fr-FR", { minimumFractionDigits: 1 });
const CARTE = "flex w-[min(85vw,380px)] shrink-0 snap-start flex-col rounded-lg border border-encre/15 bg-craie p-6 md:p-7";

/** Avis Google réels, en cartes alignées qui défilent horizontalement, comme sur la fiche Google. */
export function AvisClients({ resume, avis, numero, total }: AvisClientsProps) {
  const { avis: textes } = TEXTES;
  const rangee = useRef<HTMLUListElement>(null);

  const defiler = (sens: 1 | -1) => {
    const liste = rangee.current;
    if (!liste) return;
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    liste.scrollBy({ left: sens * liste.clientWidth * 0.8, behavior: reduit ? "auto" : "smooth" });
  };

  return (
    <section id="avis" data-trou aria-labelledby="avis-titre" className="overflow-hidden border-t border-encre/10 bg-sable/25 py-24 md:py-32">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <EnTeteSection id="avis" numero={numero} total={total} titre={textes.titre} intro={textes.intro} />
        <div className="flex gap-3">
          <button type="button" onClick={() => defiler(-1)} className="inline-flex size-11 items-center justify-center rounded-lg border border-encre/30 transition-colors hover:border-encre">
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span className="sr-only">{textes.precedent}</span>
          </button>
          <button type="button" onClick={() => defiler(1)} className="inline-flex size-11 items-center justify-center rounded-lg border border-encre/30 transition-colors hover:border-encre">
            <ArrowRight aria-hidden="true" className="size-4" />
            <span className="sr-only">{textes.suivant}</span>
          </button>
        </div>
      </div>

      <ul
        ref={rangee}
        tabIndex={0}
        aria-label={textes.region}
        data-lenis-prevent-horizontal
        className="mx-auto mt-12 flex max-w-[1440px] snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 md:scroll-px-10 md:px-10"
      >
        {/* Carte de synthèse : note globale relevée sur Google. */}
        <li className={`${CARTE} sur-sombre justify-between border-pin bg-pin text-craie`}>
          <div>
            <p className="libelle text-sable">{textes.avisGoogle}</p>
            <p className="mt-6 flex items-end gap-3">
              <span className="sr-only">{textes.noteAccessible} :</span>
              <span className="font-titre text-[clamp(4.5rem,8vw,6.5rem)] leading-[0.8] tracking-[-0.03em]">{formaterNote(resume.note)}</span>
              <span className="chiffres pb-1 text-[18px] text-craie/80">{textes.sur5}</span>
            </p>
            <Etoiles note={resume.note} className="mt-5 text-sable" />
            <p className="chiffres mt-4 text-[16px] text-craie/80">
              {resume.nombre} {textes.avisSur} {resume.source} · {textes.releve} {resume.dateReleve}
            </p>
          </div>
          <LienBouton href={resume.lien} variante="contour-sombre" className="mt-8 self-start" avecFleche>
            {textes.voirTous}
          </LienBouton>
        </li>

        {avis.map((un) => (
          <li key={un.auteur} className={CARTE}>
            <figure className="flex h-full flex-col">
              <figcaption className="flex items-center gap-3">
                <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fairway font-titre text-[20px] text-craie">
                  {un.auteur.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium">{un.auteur}</span>
                  <span className="text-[14px] text-ardoise">
                    {textes.avisGoogle} · {un.anciennete}
                  </span>
                </span>
              </figcaption>
              <blockquote className="mt-5 text-[17px] leading-relaxed">
                <p>{un.texte}</p>
              </blockquote>
              {un.mention && <p className="mt-3 text-[14px] text-ardoise italic">{un.mention}</p>}
              {un.estAVerifier && <Etiquette texte={textes.aVerifier} className="mt-4 self-start" />}
              {un.reponseMagasin && (
                <div className="mt-auto pt-6">
                  <div className="rounded-md bg-sable/40 p-4">
                    <p className="libelle text-fairway">{textes.reponse}</p>
                    <p className="mt-2 text-[16px] text-ardoise">{un.reponseMagasin}</p>
                    <Etiquette texte={textes.aVerifier} className="mt-3" />
                  </div>
                </div>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
