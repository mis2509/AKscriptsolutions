interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="28"
        height="28"
        rx="7"
        fill={inverted ? '#1E3A8A' : '#0F172A'}
      />
      <path
        d="M8 19.5L12.1 8.5H13.9L18 19.5M9.7 15.6H16.3"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 8.5V19.5"
        stroke="#60A5FA"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
