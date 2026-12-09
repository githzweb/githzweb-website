// githzweb logo, hand-traced from the master artwork (05 Images/githzweb logo).
// The angular G and the Z use the brand green (--brand); the other letters follow the text colour,
// so the logo works on both themes. Source files: public/brand/.

const G_PATH =
  "M84 0 209 0 174 30 94 30 43 81 26 105 0 80ZM115 51 215 51 215 80 140 146 77 146 40 114 136 114 164 83 87 83Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 215 146" aria-hidden className={className}>
      <path fill="var(--brand)" d={G_PATH} />
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 653 52" overflow="visible" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="9" strokeMiterlimit="10">
        <path d="M58.5 4.5H12A7.5 7.5 0 0 0 4.5 12v28a7.5 7.5 0 0 0 7.5 7.5h35a7.5 7.5 0 0 0 7.5-7.5V26.5H32" />
        <path d="M101.5 0v52" />
        <path d="M140 4.5h55M167 4.5V52" />
        <path d="M229.5 0v52M276.5 0v52M229.5 26.5h47" />
        <path d="M402.5 0 422 52l19.5-52L461 52l19.5-52" strokeWidth="8.4" />
        <path d="M564 4.5h-45.5v43H564M518.5 26.5H556" />
        <path d="M600 0v52M600 4.5h39.75a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H600M600 26.5h41.75a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6H600" />
      </g>
      <path fill="var(--brand)" d="M315 0h55v9l-43 34h43v9h-56v-9l43-34h-42z" />
    </svg>
  );
}

/** Mark + divider + wordmark, sized by the height you give it (default: header size). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-1.5 sm:gap-2.5 ${className}`}>
      <LogoMark className="h-[22px] w-auto sm:h-[26px]" />
      <span aria-hidden className="hidden h-[22px] w-px bg-line sm:block" />
      <LogoWordmark className="h-[8px] w-auto text-fg sm:h-[11px]" />
    </span>
  );
}
