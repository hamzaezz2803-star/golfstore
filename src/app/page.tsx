import { Categories } from "@/components/sections/categories";
import { Contact } from "@/components/sections/contact";
import { Galerie } from "@/components/sections/galerie";
import { AvisClients } from "@/components/sections/avis-clients";
import { Marques } from "@/components/sections/marques";
import { Ouverture } from "@/components/sections/ouverture";
import { Selection } from "@/components/sections/selection";
import { Services } from "@/components/sections/services";
import { obtenirCategories, obtenirMarques, obtenirProduitsSelection } from "@/lib/donnees/catalogue";
import { obtenirAvis, obtenirResumeAvis } from "@/lib/donnees/avis";
import { obtenirMagasin } from "@/lib/donnees/magasin";
import { obtenirGalerie, obtenirServices } from "@/lib/donnees/vitrine";

export default function PageAccueil() {
  const magasin = obtenirMagasin();
  const marques = obtenirMarques();

  // Numérotation des « trous » : la section des marques n'existe que si la liste est remplie.
  const ordre = ["accueil", "a-propos", "categories", "selection", ...(marques.length ? ["marques"] : []), "services", "avis", "galerie", "contact"];
  const numero = (id: string) => ordre.indexOf(id) + 1;
  const total = ordre.length;

  return (
    <>
      <Ouverture numeroAPropos={numero("a-propos")} total={total} horaires={magasin.horaires} />
      <Categories categories={obtenirCategories()} numero={numero("categories")} total={total} />
      <Selection produits={obtenirProduitsSelection()} whatsapp={magasin.whatsapp} numero={numero("selection")} total={total} />
      {marques.length > 0 && <Marques marques={marques} numero={numero("marques")} total={total} />}
      <Services services={obtenirServices()} numero={numero("services")} total={total} />
      <AvisClients resume={obtenirResumeAvis()} avis={obtenirAvis()} numero={numero("avis")} total={total} />
      <Galerie photos={obtenirGalerie()} numero={numero("galerie")} total={total} />
      <Contact magasin={magasin} numero={numero("contact")} total={total} />
    </>
  );
}
