import type { CSSProperties } from "react";

type Props = {
  items: string[];
  speedSeconds?: number;
  variant?: "light" | "dark";
};

export function Marquee({ items, speedSeconds = 60, variant = "light" }: Props) {
  const set = (
    <span className="marquee-set" aria-hidden="false">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="marquee-item">
          {item}
          <span className="marquee-bullet" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </span>
  );

  const style = { "--marquee-duration": `${speedSeconds}s` } as CSSProperties;

  return (
    <div className={`marquee marquee-${variant}`} style={style}>
      <div className="marquee-track">
        {set}
        <span aria-hidden="true">{set}</span>
      </div>
    </div>
  );
}
