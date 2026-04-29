import { Ornament } from "./Ornament";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
}: Props) {
  const isCenter = align === "center";
  const titleColor = tone === "dark" ? "text-aubergine" : "text-cream-soft";
  const subColor =
    tone === "dark" ? "text-aubergine/75" : "text-cream-soft/85";
  const ornamentColor = tone === "dark" ? "text-gold" : "text-gold-soft";

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={`display-section max-w-3xl ${titleColor}`}>
        {title}
      </h2>
      {isCenter && <Ornament className={ornamentColor} width={180} />}
      {subtitle && (
        <p className={`lead max-w-2xl ${subColor}`}>{subtitle}</p>
      )}
    </div>
  );
}
