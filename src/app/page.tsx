import { AvisClients } from "@/components/sections/avis-clients";
import { Contact } from "@/components/sections/contact";
import { Galerie } from "@/components/sections/galerie";
import { Marques } from "@/components/sections/marques";
import { Ouverture } from "@/components/sections/ouverture";
import { VitrineProduits } from "@/components/sections/vitrine-produits";
import { obtenirAvis, obtenirResumeAvis } from "@/lib/donnees/avis";
import { obtenirMarques, obtenirProduits } from "@/lib/donnees/catalogue";
import { obtenirMagasin } from "@/lib/donnees/magasin";
import { obtenirGalerie } from "@/lib/donnees/vitrine";

export default function PageAccueil() {
  const magasin = obtenirMagasin();
  const marques = obtenirMarques();

  // Numérotation des « trous » : la section des marques n'existe que si la liste est remplie.
  const ordre = ["accueil", "a-propos", "produits", ...(marques.length ? ["marques"] : []), "avis", "galerie", "contact"];
  const numero = (id: string) => ordre.indexOf(id) + 1;
  const total = ordre.length;

  return (
    <>
      <Ouverture numeroAPropos={numero("a-propos")} total={total} horaires={magasin.horaires} />
      <VitrineProduits produits={obtenirProduits()} whatsapp={magasin.whatsapp} telephone={magasin.telephone} numero={numero("produits")} total={total} />
      {marques.length > 0 && <Marques marques={marques} numero={numero("marques")} total={total} />}
      <AvisClients resume={obtenirResumeAvis()} avis={obtenirAvis()} numero={numero("avis")} total={total} />
      <Galerie photos={obtenirGalerie()} numero={numero("galerie")} total={total} />
      <Contact magasin={magasin} numero={numero("contact")} total={total} />
    </>
  );
}
