"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { TEXTES } from "@/contenu/fr";

/** Menu plein écran pour mobile et tablette : liens numérotés comme des trous. */
export function MenuMobile() {
  const [estOuvert, setEstOuvert] = useState(false);

  return (
    <Dialog.Root open={estOuvert} onOpenChange={setEstOuvert}>
      <Dialog.Trigger
        aria-label={TEXTES.navigation.ouvrirMenu}
        className="inline-flex size-11 items-center justify-center rounded-md border border-current/30 lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className="sur-sombre fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-pin px-5 pt-5 pb-10 text-craie data-[state=open]:animate-[apparition_180ms_ease-out]">
          <CourbesNiveau className="absolute inset-0 size-full text-mousse/10" graine={4} />
          <div className="relative flex items-center justify-between">
            <Dialog.Title className="libelle text-sable">{TEXTES.navigation.menu}</Dialog.Title>
            <Dialog.Close
              aria-label={TEXTES.navigation.fermerMenu}
              className="inline-flex size-11 items-center justify-center rounded-md border border-craie/30"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">{TEXTES.meta.description}</Dialog.Description>
          <nav aria-label={TEXTES.navigation.principale} className="relative mt-12 flex-1">
            <ol className="flex flex-col gap-2">
              {TEXTES.navigation.liens.map((lien, index) => (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    onClick={() => setEstOuvert(false)}
                    className="flex items-baseline gap-4 border-b border-craie/15 py-4"
                  >
                    <span className="chiffres text-[15px] text-mousse">{String(index + 1).padStart(2, "0")}</span>
                    <span className="font-titre text-[40px] leading-none">{lien.libelle}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <Link
            href="/#contact"
            onClick={() => setEstOuvert(false)}
            className="relative mt-10 inline-flex min-h-12 items-center justify-center rounded-md bg-mousse px-5 font-medium text-pin"
          >
            {TEXTES.navigation.boutonPrincipal}
          </Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
