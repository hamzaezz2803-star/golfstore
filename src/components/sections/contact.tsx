import type { ReactNode } from "react";
import { MessageCircle, Navigation, Phone } from "lucide-react";
import { CarteMagasin } from "@/components/ui/carte-magasin";
import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { Etiquette } from "@/components/ui/etiquette";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TableauHoraires } from "@/components/ui/tableau-horaires";
import { TEXTES } from "@/contenu/fr";
import { creerLienTelephone, creerLienWhatsApp, formaterTelephone } from "@/lib/metier/contact";
import type { Magasin } from "@/types";

const ETIQUETTE_SOMBRE = "border-sable/40 bg-sable/10 text-sable";

function Ligne({ libelle, children }: { libelle: string; children: ReactNode }) {
  return (
    <div className="border-b border-craie/15 py-4">
      <dt className="libelle text-sable">{libelle}</dt>
      <dd className="mt-1.5 text-[18px]">{children}</dd>
    </div>
  );
}

function ACompleter() {
  return <Etiquette texte={TEXTES.commun.aCompleter} className={ETIQUETTE_SOMBRE} />;
}

/** Trou final : coordonnées, carte du magasin et horaires. */
export function Contact({ magasin, numero, total }: { magasin: Magasin; numero: number; total: number }) {
  const { contact } = TEXTES;
  const lienWhatsApp = creerLienWhatsApp(magasin.whatsapp, contact.messageWhatsApp);
  const adresse = [magasin.adresse, magasin.ville].filter(Boolean).join(", ");

  return (
    <section id="contact" data-trou aria-labelledby="contact-titre" className="sur-sombre relative overflow-hidden bg-pin py-16 text-craie md:py-28">
      <CourbesNiveau className="absolute inset-0 size-full text-mousse/10" graine={2.5} />
      <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <EnTeteSection id="contact" numero={numero} total={total} titre={contact.titre} intro={contact.intro} surSombre />
          {/* Bouton principal : WhatsApp s'il est renseigné, sinon l'appel. */}
          {lienWhatsApp ? (
            <LienBouton href={lienWhatsApp} variante="principal-sombre" className="mt-10" icone={<MessageCircle aria-hidden="true" className="size-4" />}>
              {contact.whatsapp}
            </LienBouton>
          ) : (
            magasin.telephone && (
              <LienBouton href={creerLienTelephone(magasin.telephone)} variante="principal-sombre" className="mt-10" icone={<Phone aria-hidden="true" className="size-4" />}>
                {contact.appeler}
              </LienBouton>
            )
          )}
          <dl className="mt-12 border-t border-craie/15">
            <Ligne libelle={contact.adresse}>
              {adresse || <ACompleter />}
              {magasin.codeLocalisation && <span className="chiffres mt-1 block text-[15px] text-sable">{magasin.codeLocalisation}</span>}
            </Ligne>
            <Ligne libelle={contact.telephone}>
              {magasin.telephone ? (
                <a href={creerLienTelephone(magasin.telephone)} className="chiffres text-[20px] hover:underline">
                  {formaterTelephone(magasin.telephone)}
                </a>
              ) : (
                <ACompleter />
              )}
            </Ligne>
            <Ligne libelle={contact.whatsappLibelle}>
              {magasin.whatsapp ? (
                <a href={lienWhatsApp ?? undefined} target="_blank" rel="noopener noreferrer" className="chiffres text-[20px] hover:underline">
                  {formaterTelephone(magasin.whatsapp)}
                </a>
              ) : (
                <ACompleter />
              )}
            </Ligne>
            <Ligne libelle={contact.instagram}>
              {magasin.instagram ? (
                <a href={magasin.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {magasin.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, "")}
                </a>
              ) : (
                <ACompleter />
              )}
            </Ligne>
          </dl>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:mt-24">
          <h3 className="libelle mb-3 text-sable">{contact.horaires}</h3>
          {magasin.horaires.length > 0 ? <TableauHoraires horaires={magasin.horaires} /> : <ACompleter />}
        </div>
      </div>

      {/* Carte en bande horizontale, sur toute la largeur du contenu. */}
      <div className="relative mx-auto mt-16 max-w-[1440px] px-5 md:mt-20 md:px-10">
        {magasin.coordonnees ? (
          <CarteMagasin
            latitude={magasin.coordonnees.latitude}
            longitude={magasin.coordonnees.longitude}
            nom={magasin.nom}
            adresse={adresse}
            codeLocalisation={magasin.codeLocalisation}
            horaires={contact.horairesResume}
            telephone={magasin.telephone}
            lienItineraire={magasin.lienItineraire}
          />
        ) : (
          magasin.lienItineraire && (
            <LienBouton href={magasin.lienItineraire} variante="contour-sombre" icone={<Navigation aria-hidden="true" className="size-4" />}>
              {contact.itineraire}
            </LienBouton>
          )
        )}
      </div>
    </section>
  );
}
