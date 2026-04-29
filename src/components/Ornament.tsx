type OrnamentProps = {
  className?: string;
  width?: number;
};

export function Ornament({ className = "", width = 180 }: OrnamentProps) {
  return (
    <svg
      width={width}
      height={width / 7}
      viewBox="0 0 280 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="20"
        x2="100"
        y2="20"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.65"
      />
      <line
        x1="180"
        y1="20"
        x2="280"
        y2="20"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.65"
      />
      <path
        d="M115 20 C 122 12, 132 12, 140 20 C 148 28, 158 28, 165 20"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="140" cy="20" r="2.2" fill="currentColor" />
      <circle cx="105" cy="20" r="1.4" fill="currentColor" opacity="0.7" />
      <circle cx="175" cy="20" r="1.4" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function CornerOrnament({
  className = "",
  size = 90,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 10 L 60 10 M10 10 L 10 60"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.55"
      />
      <path
        d="M16 16 C 30 16, 36 22, 36 36"
        stroke="currentColor"
        strokeWidth="0.7"
        fill="none"
      />
      <path
        d="M36 16 C 36 22, 30 28, 22 30 M22 30 C 18 26, 16 22, 16 16"
        stroke="currentColor"
        strokeWidth="0.7"
        fill="none"
        opacity="0.85"
      />
      <circle cx="38" cy="38" r="1.4" fill="currentColor" />
      <circle cx="44" cy="44" r="0.9" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
