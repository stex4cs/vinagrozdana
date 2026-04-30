const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

type Props = {
  n: number;
  label: string;
  className?: string;
};

export function ChapterMark({ n, label, className = "" }: Props) {
  const numeral = numerals[n - 1] ?? String(n);
  return (
    <span
      className={`font-wordmark text-[0.74rem] tracking-[0.42em] text-gold inline-flex items-center gap-3 ${className}`}
    >
      <span aria-hidden="true" className="opacity-60">—</span>
      <span>
        {label} {numeral}
      </span>
      <span aria-hidden="true" className="opacity-60">—</span>
    </span>
  );
}

export function ChapterBackdrop({
  n,
  className = "",
  tone = "dark",
}: {
  n: number;
  className?: string;
  tone?: "dark" | "light";
}) {
  const numeral = numerals[n - 1] ?? String(n);
  return (
    <span
      aria-hidden="true"
      className={`chapter-backdrop ${tone === "light" ? "is-light" : ""} ${className}`}
    >
      {numeral}
    </span>
  );
}
