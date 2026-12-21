export function EditorialMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Editorial Nib and Cursor Mark"
      className={className}
    >
      {/* Subtle outer architectural frame */}
      <rect
        x="10"
        y="10"
        width="100"
        height="100"
        rx="2"
        className="stroke-border"
        strokeWidth="1.25"
      />

      {/* Geometric fountain-pen nib */}
      <path
        d="M60 24L84 62L70 86H50L36 62L60 24Z"
        className="stroke-foreground"
        strokeWidth="2.25"
        strokeLinejoin="round"
      />

      {/* Nib slit & editorial cursor line */}
      <line
        x1="60"
        y1="24"
        x2="60"
        y2="56"
        className="stroke-foreground"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Live publishing / signal dot */}
      <circle cx="60" cy="62" r="5" className="fill-accent" />

      {/* Base collar */}
      <line
        x1="46"
        y1="94"
        x2="74"
        y2="94"
        className="stroke-foreground"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
