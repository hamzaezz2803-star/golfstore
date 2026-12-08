import { INDICATIF_MAROC } from "@/lib/constantes";

/** « +212612345678 » devient « 06 12 34 56 78 » ; les autres formats sont rendus tels quels. */
export function formaterTelephone(international: string): string {
  const chiffres = international.replace(/\s/g, "");
  if (!chiffres.startsWith(INDICATIF_MAROC)) return international;
  const national = "0" + chiffres.slice(INDICATIF_MAROC.length);
  return national.match(/.{1,2}/g)?.join(" ") ?? national;
}

export function creerLienTelephone(international: string): string {
  return `tel:${international.replace(/\s/g, "")}`;
}

/** Lien WhatsApp avec un message prérempli, ou null si le numéro n'est pas renseigné. */
export function creerLienWhatsApp(international: string | null, message: string): string | null {
  if (!international) return null;
  const numero = international.replace(/[^\d]/g, "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
}
