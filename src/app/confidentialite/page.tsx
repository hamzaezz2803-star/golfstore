import type { Metadata } from "next";
import { PageLegale } from "@/components/sections/page-legale";
import { PAGES_LEGALES } from "@/contenu/legal";

const CONTENU = PAGES_LEGALES.confidentialite;

export const metadata: Metadata = { title: CONTENU.titre, description: CONTENU.description };

export default function Page() {
  return <PageLegale contenu={CONTENU} />;
}
