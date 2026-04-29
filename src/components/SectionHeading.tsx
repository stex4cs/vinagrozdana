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
    tone === "dark" ? "text-aubergine/75" : "text-cream-soft/80";
  const ornamentColor = tone === "dark" ? "text-gold" : "text-gold-soft";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`font-serif ${titleColor} text-3xl md:text-5xl leading-[1.1] tracking-tight max-w-3xl`}
      >
        {title}
      </h2>
      {isCenter && (
        <Ornament className={ornamentColor} width={180} />
      )}
      {subtitle && (
        <p
          className={`max-w-2xl text-lg md:text-xl leading-relaxed italic ${subColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
