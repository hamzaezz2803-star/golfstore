import { cn } from "@/lib/utils";

const NOMBRE_COURBES = 11;
const POINTS_PAR_COURBE = 72;
const DECALAGE_DESSIN_MS = 90;

/** Une courbe fermée légèrement ondulée, comme une ligne de niveau de green. */
function tracerCourbe(rang: number, graine: number): string {
  const rayon = 40 + rang * 34;
  const points: string[] = [];
  for (let i = 0; i <= POINTS_PAR_COURBE; i++) {
    const angle = (i / POINTS_PAR_COURBE) * Math.PI * 2;
    const ondulation =
      Math.sin(angle * 3 + graine + rang * 0.35) * (6 + rang * 2.2) +
      Math.cos(angle * 5 - graine * 0.7) * (3 + rang);
    const r = rayon + ondulation;
    const x = 500 + Math.cos(angle) * r * 1.35;
    const y = 400 + Math.sin(angle) * r;
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ") + " Z";
}

interface CourbesNiveauProps {
  className?: string;
  graine?: number;
  /** Les courbes se dessinent l'une après l'autre, du centre vers l'extérieur. */
  anime?: boolean;
}

/** Motif décoratif de lignes de niveau (SVG statique, calculé au rendu). */
export function CourbesNiveau({ className, graine = 1, anime = false }: CourbesNiveauProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 800"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none", className)}
    >
      {Array.from({ length: NOMBRE_COURBES }, (_, rang) => (
        <path
          key={rang}
          d={tracerCourbe(rang, graine)}
          fill="none"
          stroke="currentColor"
          strokeWidth={rang % 4 === 0 ? 1.2 : 0.7}
          pathLength={anime ? 1 : undefined}
          className={anime ? "courbe-dessin" : undefined}
          style={anime ? { animationDelay: `${rang * DECALAGE_DESSIN_MS}ms` } : undefined}
        />
      ))}
    </svg>
  );
}
