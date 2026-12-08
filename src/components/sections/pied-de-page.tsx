import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { TEXTES } from "@/contenu/fr";
import { obtenirMagasin } from "@/lib/donnees/magasin";

/** Pied de page : grand nom du magasin, liens, informations légales. */
export function PiedDePage() {
  const magasin = obtenirMagasin();
  const { piedDePage, navigation, commun } = TEXTES;
  const legal = [
    { libelle: piedDePage.raisonSociale, valeur: magasin.raisonSociale },
    { libelle: piedDePage.ice, valeur: magasin.ice },
    { libelle: piedDePage.rc, valeur: magasin.rc },
  ];

  return (
    <footer className="sur-sombre border-t border-craie/10 bg-pin text-craie">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-[16px] text-craie/75">{TEXTES.meta.description}</p>
          </div>
          <nav aria-label={piedDePage.planDuSite} className="md:col-span-3">
            <ul className="flex flex-col gap-1 text-[16px]">
              {navigation.liens.map((lien) => (
                <li key={lien.href}>
                  <Link href={lien.href} className="inline-block py-1.5 hover:underline">{lien.libelle}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <h2 className="libelle text-sable">{piedDePage.legal}</h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
              {legal.map((ligne) => (
                <div key={ligne.libelle} className="contents">
                  <dt className="text-craie/70">{ligne.libelle}</dt>
                  <dd>{ligne.valeur ?? commun.aCompleter}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              {piedDePage.liensLegaux.map((lien) => (
                <li key={lien.href}>
                  <Link href={lien.href} className="inline-block py-1.5 underline-offset-4 hover:underline">{lien.libelle}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p aria-hidden="true" className="mt-20 font-titre text-[clamp(3.4rem,13vw,13rem)] leading-[0.85] tracking-[-0.04em] text-craie/90 select-none">
          Pro Golf <br />
          <em className="italic text-mousse">Bouskoura</em>
        </p>
        <p className="mt-8 text-[14px] text-craie/60">
          © {magasin.nom}. {piedDePage.droits}
        </p>
      </div>
    </footer>
  );
}
