const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

type Props = {
  n: number;
  label: string;
  className?: string;
};

export function ChapterMark({ n, label, className = "" }: Props) {
  const numeral = numerals[n - 1] ?? String(n);
  const text = `${label} ${numeral}`;
  const chars = Array.from(text);
  return (
    <span
      className={`chapter-mark font-wordmark text-[0.74rem] tracking-[0.42em] text-gold inline-flex items-center gap-3 ${className}`}
    >
      <span aria-hidden="true" className="chapter-mark-rule" />
      <span className="chapter-mark-text">
        {chars.map((ch, i) => (
          <span
            key={i}
            className="chapter-mark-char"
            style={{ ["--char-i" as string]: i }}
          >
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="chapter-mark-rule" />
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
