export function PenguinMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Sxlabaura"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="32" cy="36" rx="18" ry="22" fill="currentColor" />
      <ellipse cx="32" cy="40" rx="11" ry="14" fill="#fff" />
      <circle cx="32" cy="18" r="12" fill="currentColor" />
      <ellipse cx="27" cy="16" rx="3.2" ry="3.6" fill="#fff" />
      <ellipse cx="37" cy="16" rx="3.2" ry="3.6" fill="#fff" />
      <circle cx="27.5" cy="16.5" r="1.5" fill="currentColor" />
      <circle cx="37.5" cy="16.5" r="1.5" fill="currentColor" />
      <path
        d="M28 21 L32 27 L36 21 Z"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 34 Q10 40 14 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M50 34 Q54 40 50 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M24 56 L28 58 L26 54 Z" fill="#fff" stroke="currentColor" strokeWidth="1" />
      <path d="M36 56 L40 58 L38 54 Z" fill="#fff" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
