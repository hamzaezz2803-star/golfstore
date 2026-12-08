import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TEXTES } from "@/contenu/fr";
import type { PageLegale as Contenu } from "@/contenu/legal";

/** Mise en page éditoriale commune aux pages légales. */
export function PageLegale({ contenu }: { contenu: Contenu }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-40 pb-28 md:px-10">
      <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-[15px] text-ardoise hover:text-encre">
        <ArrowLeft aria-hidden="true" className="size-4" />
        {TEXTES.introuvable.retour}
      </Link>
      <h1 className="mt-8 font-titre text-[clamp(2.5rem,6vw,4.5rem)] leading-none tracking-[-0.02em]">{contenu.titre}</h1>
      <p className="mt-5 text-[20px] text-ardoise">{contenu.description}</p>
      {contenu.sections.map((section, index) => (
        <section key={section.titre} className="mt-14 border-t border-encre/15 pt-8">
          <h2 className="flex items-baseline gap-4 font-titre text-[30px] leading-tight">
            <span className="chiffres text-[16px] text-drapeau">{String(index + 1).padStart(2, "0")}</span>
            {section.titre}
          </h2>
          <p className="mt-4 text-ardoise">{section.texte}</p>
        </section>
      ))}
    </article>
  );
}
