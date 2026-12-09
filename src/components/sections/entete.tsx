"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Flag } from "lucide-react";
import { MenuMobile } from "@/components/sections/menu-mobile";
import { BoutonTheme } from "@/components/ui/bouton-theme";
import { LienBouton } from "@/components/ui/lien-bouton";
import { Logo } from "@/components/ui/logo";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";

const SEUIL_FOND_PX = 40;
/** Une section devient « le trou courant » quand son haut passe ce point de l'écran. */
const POINT_TROU_COURANT = 0.4;

function mesurerParcours() {
  const hauteurMax = document.documentElement.scrollHeight - window.innerHeight;
  const progression = hauteurMax > 0 ? Math.min(1, window.scrollY / hauteurMax) : 0;
  const trous = Array.from(document.querySelectorAll<HTMLElement>("[data-trou]"));
  const passes = trous.filter((t) => t.getBoundingClientRect().top < window.innerHeight * POINT_TROU_COURANT);
  return { progression, trouCourant: Math.max(1, passes.length), total: trous.length };
}

export function Entete() {
  const balleRef = useRef<HTMLSpanElement>(null);
  const [aDefile, setADefile] = useState(false);
  // Seul l'accueil commence sur la vidéo : ailleurs, l'en-tête a toujours son fond.
  const chemin = usePathname();
  const estSurFond = aDefile || chemin !== "/";
  const [trou, setTrou] = useState({ courant: 1, total: 0 });

  useEffect(() => {
    let image = 0;
    const mettreAJour = () => {
      image = 0;
      const { progression, trouCourant, total } = mesurerParcours();
      balleRef.current?.style.setProperty("--progression", String(progression));
      setADefile(window.scrollY > SEUIL_FOND_PX);
      setTrou((avant) => (avant.courant === trouCourant && avant.total === total ? avant : { courant: trouCourant, total }));
    };
    const surDefilement = () => {
      if (!image) image = requestAnimationFrame(mettreAJour);
    };
    mettreAJour();
    window.addEventListener("scroll", surDefilement, { passive: true });
    window.addEventListener("resize", surDefilement);
    return () => {
      window.removeEventListener("scroll", surDefilement);
      window.removeEventListener("resize", surDefilement);
      cancelAnimationFrame(image);
    };
  }, []);

  const formater = (n: number) => String(n).padStart(2, "0");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        estSurFond ? "bg-craie/95 text-encre backdrop-blur-sm" : "sur-sombre text-craie",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <Link href="/" aria-label={TEXTES.navigation.accueil} className="rounded-sm">
          <Logo />
        </Link>
        <nav aria-label={TEXTES.navigation.principale} className="hidden lg:block">
          <ul className="flex gap-8 text-[15px]">
            {TEXTES.navigation.liens.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100">
                  {lien.libelle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <LienBouton href="/produits" variante={estSurFond ? "contour" : "contour-sombre"} className="hidden sm:inline-flex">
            {TEXTES.navigation.boutonPrincipal}
          </LienBouton>
          <BoutonTheme />
          <MenuMobile />
        </div>
      </div>
      <div
        role="progressbar"
        aria-label={TEXTES.navigation.progression}
        aria-valuemin={1}
        aria-valuemax={trou.total || 1}
        aria-valuenow={trou.courant}
        className="mx-auto flex max-w-[1440px] items-center gap-3 px-5 md:px-10"
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current opacity-50" />
        <span ref={balleRef} className="relative h-px flex-1 bg-current/25" style={{ ["--progression" as string]: 0 }}>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-0 size-2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_0_2px_var(--color-drapeau)]"
            style={{ left: "calc(var(--progression) * (100% - 8px))" }}
          />
        </span>
        <Flag aria-hidden="true" className="size-3.5 text-drapeau" />
        <span className={cn("chiffres hidden w-20 text-right text-[14px]", trou.total > 0 && "md:inline")}>
          {TEXTES.commun.trou} {formater(trou.courant)}/{formater(trou.total)}
        </span>
      </div>
    </header>
  );
}
