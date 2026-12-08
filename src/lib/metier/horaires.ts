import type { JourSemaine, PlageHoraire, StatutOuverture } from "@/types";

const JOURS_ANGLAIS: Record<string, JourSemaine> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

const MINUTES_PAR_HEURE = 60;
const JOURS_PAR_SEMAINE = 7;

export function convertirEnMinutes(heure: string): number {
  const [heures, minutes] = heure.split(":").map(Number);
  return heures * MINUTES_PAR_HEURE + minutes;
}

/** Jour et minute de la journée dans le fuseau du magasin, quel que soit celui du visiteur. */
export function obtenirMomentLocal(date: Date, fuseau: string) {
  const parties = new Intl.DateTimeFormat("en-US", {
    timeZone: fuseau,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const valeur = (type: string) => parties.find((p) => p.type === type)?.value ?? "";
  return {
    jour: JOURS_ANGLAIS[valeur("weekday")],
    minutes: Number(valeur("hour")) * MINUTES_PAR_HEURE + Number(valeur("minute")),
  };
}

function plagesDuJour(horaires: PlageHoraire[], jour: JourSemaine) {
  return horaires
    .filter((plage) => plage.jour === jour)
    .sort((a, b) => convertirEnMinutes(a.ouverture) - convertirEnMinutes(b.ouverture));
}

export function calculerStatutOuverture(
  horaires: PlageHoraire[],
  jour: JourSemaine,
  minutes: number,
): StatutOuverture {
  const plageEnCours = plagesDuJour(horaires, jour).find(
    (plage) =>
      minutes >= convertirEnMinutes(plage.ouverture) &&
      minutes < convertirEnMinutes(plage.fermeture),
  );
  if (plageEnCours) {
    return { estOuvert: true, prochainChangement: plageEnCours.fermeture, jourProchainChangement: null };
  }

  for (let decalage = 0; decalage < JOURS_PAR_SEMAINE; decalage++) {
    const jourTeste = ((jour + decalage) % JOURS_PAR_SEMAINE) as JourSemaine;
    const prochaine = plagesDuJour(horaires, jourTeste).find(
      (plage) => decalage > 0 || convertirEnMinutes(plage.ouverture) > minutes,
    );
    if (prochaine) {
      return {
        estOuvert: false,
        prochainChangement: prochaine.ouverture,
        jourProchainChangement: decalage === 0 ? null : jourTeste,
      };
    }
  }
  return { estOuvert: false, prochainChangement: null, jourProchainChangement: null };
}
