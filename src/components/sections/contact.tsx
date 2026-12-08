import type { ReactNode } from "react";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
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

/** Trou final : coordonnées, horaires et plan stylisé (pas de carte Google, donc pas de cookies tiers). */
export function Contact({ magasin, numero, total }: { magasin: Magasin; numero: number; total: number }) {
  const { contact } = TEXTES;
  const lienWhatsApp = creerLienWhatsApp(magasin.whatsapp, contact.messageWhatsApp);
  const adresse = [magasin.adresse, magasin.ville].filter(Boolean).join(", ");

  return (
    <section id="contact" data-trou aria-labelledby="contact-titre" className="sur-sombre relative overflow-hidden bg-pin py-24 text-craie md:py-36">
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
            <Ligne libelle={contact.email}>
              {magasin.email ? <a href={`mailto:${magasin.email}`} className="hover:underline">{magasin.email}</a> : <ACompleter />}
            </Ligne>
          </dl>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-5 lg:col-start-8 lg:mt-24">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-lg border border-craie/20 bg-pin-clair">
            {magasin.lienCarte ? (
              <iframe
                src={magasin.lienCarte}
                title={contact.planAlt}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <>
                <CourbesNiveau className="absolute inset-0 size-full text-mousse/35" graine={7} />
                <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
                  <MapPin aria-hidden="true" className="size-10 fill-drapeau text-craie" />
                </div>
                <figcaption className="sr-only">{contact.planAlt}</figcaption>
              </>
            )}
          </figure>
          {/* Sous la carte, pour ne pas masquer ses commandes de zoom. */}
          {magasin.lienItineraire && (
            <LienBouton href={magasin.lienItineraire} variante="contour-sombre" className="-mt-6 self-start" icone={<Navigation aria-hidden="true" className="size-4" />}>
              {contact.itineraire}
            </LienBouton>
          )}
          <div>
            <h3 className="libelle mb-3 text-sable">{contact.horaires}</h3>
            {magasin.horaires.length > 0 ? <TableauHoraires horaires={magasin.horaires} /> : <ACompleter />}
          </div>
        </div>
      </div>
    </section>
  );
}
