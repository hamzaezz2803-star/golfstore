"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "lucide-react";
import { ApercuCurseur } from "@/components/sections/apercu-curseur";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";
import type { Categorie } from "@/types";

interface CategoriesProps {
  categories: Categorie[];
  numero: number;
  total: number;
}

/** Trou 03 : index typographique des catégories, sans cartes. */
export function Categories({ categories, numero, total }: CategoriesProps) {
  const [survolee, setSurvolee] = useState<string | null>(null);
  const [ouverte, setOuverte] = useState<string | null>(null);

  return (
    <section id="categories" data-trou aria-labelledby="categories-titre" className="relative py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12">
        <EnTeteSection
          id="categories"
          numero={numero}
          total={total}
          titre={TEXTES.categories.titre}
          intro={TEXTES.categories.intro}
          className="lg:col-span-4 lg:self-start lg:sticky lg:top-32"
        />
        <ol className="border-t border-encre/15 lg:col-span-8" onPointerLeave={() => setSurvolee(null)}>
          {categories.map((categorie, index) => {
            const estOuverte = ouverte === categorie.id;
            return (
              <li key={categorie.id} className="border-b border-encre/15">
                <button
                  type="button"
                  aria-expanded={estOuverte}
                  aria-controls={`categorie-${categorie.id}`}
                  onClick={() => setOuverte(estOuverte ? null : categorie.id)}
                  onPointerEnter={() => setSurvolee(categorie.id)}
                  className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 py-6 text-left md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:py-8"
                >
                  <span className="chiffres text-[15px] text-drapeau">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-titre text-[clamp(2rem,5vw,4rem)] leading-none tracking-[-0.02em] transition-transform duration-200 ease-(--ease-golf) group-hover:translate-x-3">
                    {categorie.nom}
                  </span>
                  <span className="hidden text-[16px] text-ardoise md:block">{categorie.description}</span>
                  <Plus
                    aria-hidden="true"
                    className={cn("size-5 self-center transition-transform duration-200", estOuverte && "rotate-45")}
                  />
                </button>
                <div id={`categorie-${categorie.id}`} hidden={!estOuverte} className="pb-8 md:pl-20">
                  <p className="mb-5 text-ardoise md:hidden">{categorie.description}</p>
                  <div className="relative aspect-[16/10] max-w-xl overflow-hidden rounded-md bg-sable">
                    <Image src={categorie.photo.src} alt={categorie.photo.alt} fill sizes="(max-width: 767px) 100vw, 600px" className="object-cover" />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <ApercuCurseur categories={categories} actif={ouverte ? null : survolee} />
    </section>
  );
}
