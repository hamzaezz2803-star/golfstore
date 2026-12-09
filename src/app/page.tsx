import { AvisClients } from "@/components/sections/avis-clients";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { GuideSac } from "@/components/sections/guide-sac";
import { Marques } from "@/components/sections/marques";
import { Ouverture } from "@/components/sections/ouverture";
import { VitrineProduits } from "@/components/sections/vitrine-produits";
import { obtenirAvis, obtenirResumeAvis } from "@/lib/donnees/avis";
import { obtenirMarques, obtenirProduits } from "@/lib/donnees/catalogue";
import { obtenirNiveaux } from "@/lib/donnees/guide-sac";
import { obtenirMagasin } from "@/lib/donnees/magasin";

export default function PageAccueil() {
  const magasin = obtenirMagasin();
  const marques = obtenirMarques();

  // Numérotation des « trous » : la section des marques n'existe que si la liste est remplie.
  const ordre = ["accueil", "a-propos", "produits", "experience", "guide", ...(marques.length ? ["marques"] : []), "avis", "contact"];
  const numero = (id: string) => ordre.indexOf(id) + 1;
  const total = ordre.length;

  return (
    <>
      <Ouverture numeroAPropos={numero("a-propos")} total={total} horaires={magasin.horaires} />
      <VitrineProduits produits={obtenirProduits()} whatsapp={magasin.whatsapp} telephone={magasin.telephone} numero={numero("produits")} total={total} />
      <Experience numero={numero("experience")} total={total} />
      <GuideSac niveaux={obtenirNiveaux()} numero={numero("guide")} total={total} />
      {marques.length > 0 && <Marques marques={marques} numero={numero("marques")} total={total} />}
      <AvisClients resume={obtenirResumeAvis()} avis={obtenirAvis()} numero={numero("avis")} total={total} />
      <Contact magasin={magasin} numero={numero("contact")} total={total} />
    </>
  );
}
