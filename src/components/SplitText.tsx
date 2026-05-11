"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  italicLast?: boolean;
  italicWrap?: boolean;
  delay?: number;
  stagger?: number;
  mode?: "word" | "char";
};

export function SplitText({
  text,
  as: Tag = "span",
  className = "",
  italicLast = false,
  italicWrap = false,
  delay = 0,
  stagger = 70,
  mode = "word",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "-40px 0px -40px 0px", threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const tokens =
    mode === "word"
      ? text.split(/(\s+)/)
      : Array.from(text);

  let visibleIndex = 0;

  return (
    <Tag
      ref={ref as never}
      className={`split-text ${visible ? "is-visible" : ""} ${className}`}
    >
      {tokens.map((token, i) => {
        if (mode === "word" && /^\s+$/.test(token)) {
          return <span key={i}>{token}</span>;
        }
        const isLast = i === tokens.length - 1;
        const italic =
          italicWrap || (italicLast && isLast);
        const style = {
          "--word-i": visibleIndex,
          "--word-delay": `${delay + visibleIndex * stagger}ms`,
        } as CSSProperties;
        visibleIndex += 1;
        return (
          <span key={i} className="split-word" style={style}>
            <span className={`split-word-inner ${italic ? "italic" : ""}`}>
              {token}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
