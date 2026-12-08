"use client";

/**
 * Script exécuté pendant la lecture du HTML, avant le premier affichage.
 * Côté client, le type « text/plain » évite qu'il soit rejoué et l'avertissement de React.
 */
export function ScriptEnLigne({ code }: { code: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
