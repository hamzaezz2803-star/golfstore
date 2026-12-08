import { cn } from "@/lib/utils";

/** Logo provisoire : drapeau de green et nom du magasin (Pro Golf Bouskoura). À remplacer par le vrai logo s'il existe. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-end gap-2", className)}>
      <svg aria-hidden="true" viewBox="0 0 20 28" className="h-7 w-5">
        <line x1="4" y1="2" x2="4" y2="26" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4.8 2.5 L17 6.5 L4.8 10.5 Z" fill="var(--color-drapeau)" />
        <ellipse cx="4" cy="26" rx="3.6" ry="1.2" fill="currentColor" opacity="0.35" />
      </svg>
      <span className="font-titre text-[24px] leading-none tracking-[-0.02em]">
        Pro Golf <em className="italic">Bouskoura</em>
      </span>
    </span>
  );
}
