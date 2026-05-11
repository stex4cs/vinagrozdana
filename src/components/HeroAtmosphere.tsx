"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export function HeroAtmosphere() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let pending = false;
    const onScroll = () => {
      if (pending) return;
      pending = true;
      raf = requestAnimationFrame(() => {
        pending = false;
        setScrollY(window.scrollY);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  const style = {
    "--scroll-y": `${scrollY}px`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className="hero-atmosphere"
      aria-hidden="true"
      style={style}
    >
      {/* Far layer — large soft gold orb */}
      <span className="atm-orb atm-orb-gold" />
      {/* Far layer — large lilac orb */}
      <span className="atm-orb atm-orb-lilac" />

      {/* Drifting vine leaves */}
      <svg
        className="atm-leaf atm-leaf-1"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path
          d="M60 16 C 34 24, 22 50, 28 78 C 36 100, 64 108, 88 96 C 78 80, 74 64, 78 46 C 70 36, 64 26, 60 16 Z"
          fill="currentColor"
          opacity="0.18"
        />
        <path
          d="M60 22 L 60 102"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.4"
        />
        <path
          d="M60 46 L 80 36 M60 62 L 84 56 M60 78 L 80 78"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.35"
        />
      </svg>

      <svg
        className="atm-leaf atm-leaf-2"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path
          d="M60 16 C 34 24, 22 50, 28 78 C 36 100, 64 108, 88 96 C 78 80, 74 64, 78 46 C 70 36, 64 26, 60 16 Z"
          fill="currentColor"
          opacity="0.12"
        />
      </svg>

      {/* Tendrils — curling lines */}
      <svg className="atm-tendril atm-tendril-1" viewBox="0 0 200 200" fill="none">
        <path
          d="M10 100 C 40 60, 80 60, 100 100 C 120 140, 160 140, 190 100"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.35"
          fill="none"
        />
        <circle cx="100" cy="100" r="1.6" fill="currentColor" opacity="0.5" />
      </svg>

      <svg className="atm-tendril atm-tendril-2" viewBox="0 0 200 200" fill="none">
        <path
          d="M20 180 C 40 140, 70 140, 90 100 C 110 60, 140 60, 180 30"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.3"
          fill="none"
        />
      </svg>

      {/* Gold dust particles */}
      <span className="atm-dust atm-dust-1" />
      <span className="atm-dust atm-dust-2" />
      <span className="atm-dust atm-dust-3" />
      <span className="atm-dust atm-dust-4" />
      <span className="atm-dust atm-dust-5" />
      <span className="atm-dust atm-dust-6" />
      <span className="atm-dust atm-dust-7" />
      <span className="atm-dust atm-dust-8" />
    </div>
  );
}
