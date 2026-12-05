type PhaseMarkProps = {
  id: string;
  className?: string;
};

/** The one brand glyph: a disc with an offset counter, not a moon icon. */
export function PhaseMark({ id, className }: PhaseMarkProps) {
  const maskId = `phase-cut-${id}`;

  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <mask id={maskId}>
        <rect width="20" height="20" fill="white" />
        <circle cx="12.9" cy="10" r="6.1" fill="black" />
      </mask>
      <circle cx="10" cy="10" r="9" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}
