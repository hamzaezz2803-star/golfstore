import { Etiquette } from "@/components/ui/etiquette";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { TEXTES } from "@/contenu/fr";
import type { Service } from "@/types";

interface ServicesProps {
  services: Service[];
  numero: number;
  total: number;
}

/** « Pourquoi nous choisir », présenté comme une carte de score. */
export function Services({ services, numero, total }: ServicesProps) {
  const { services: textes, commun } = TEXTES;
  return (
    <section id="services" data-trou aria-labelledby="services-titre" className="py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <EnTeteSection id="services" numero={numero} total={total} titre={textes.titre} intro={textes.intro} className="lg:col-span-5" />
        <table className="w-full border-collapse text-left lg:col-span-7 lg:mt-24">
          <thead>
            <tr className="libelle border-y-2 border-encre text-ardoise">
              <th scope="col" className="w-14 py-3 pr-4 font-medium">{textes.colonneNumero}</th>
              <th scope="col" className="py-3 pr-4 font-medium">{textes.colonneService}</th>
              <th scope="col" className="hidden py-3 font-medium md:table-cell">{textes.colonneDetail}</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr key={service.titre} className="border-b border-encre/15 align-top transition-colors duration-150 hover:bg-sable/30">
                <td className="chiffres py-6 pr-4 text-[22px] text-drapeau">{index + 1}</td>
                <th scope="row" className="py-6 pr-4 font-normal">
                  <span className="font-titre text-[26px] leading-tight md:text-[30px]">{service.titre}</span>
                  {service.estAConfirmer && <Etiquette texte={commun.aConfirmer} className="mt-2 flex w-fit" />}
                  <p className="mt-3 text-[16px] text-ardoise md:hidden">{service.description}</p>
                </th>
                <td className="hidden py-6 text-ardoise md:table-cell">{service.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
