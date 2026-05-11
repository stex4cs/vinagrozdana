"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  src: string;
  alt: string;
  dark?: boolean;
  sizes?: string;
  priority?: boolean;
  vtName?: string;
};

export function WineBottle({ src, alt, dark = false, sizes, priority = false, vtName }: Props) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [reduced, setReduced] = useState(false);
  const [tilt, setTilt] = useState<{ x: number; y: number; gx: number; gy: number; active: boolean }>({
    x: 0,
    y: 0,
    gx: 50,
    gy: 50,
    active: false,
  });
  const [parallax, setParallax] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { rootMargin: "-40px 0px -40px 0px", threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = frameRef.current;
    if (!el) return;
    let raf = 0;
    let pending = false;
    const compute = () => {
      pending = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Where the element center is relative to viewport center: -1 (above) to 1 (below)
      const center = rect.top + rect.height / 2;
      const rel = (center - vh / 2) / (vh / 2);
      // translate up to ~28px in opposite direction of viewport center
      const t = Math.max(-1, Math.min(1, rel)) * -28;
      setParallax(t);
    };
    const onScroll = () => {
      if (pending) return;
      pending = true;
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 9; // rotateX
    const ry = (px - 0.5) * 9; // rotateY
    setTilt({ x: rx, y: ry, gx: px * 100, gy: py * 100, active: true });
  };

  const onLeave = () => {
    setTilt({ x: 0, y: 0, gx: 50, gy: 50, active: false });
  };

  const style = {
    "--tilt-x": `${tilt.x}deg`,
    "--tilt-y": `${tilt.y}deg`,
    "--glow-x": `${tilt.gx}%`,
    "--glow-y": `${tilt.gy}%`,
    "--parallax-y": `${parallax}px`,
    ...(vtName ? { viewTransitionName: vtName } : {}),
  } as CSSProperties;

  return (
    <div
      ref={frameRef}
      className={`bottle-frame ${dark ? "is-dark" : ""} ${tilt.active ? "is-tilting" : ""} ${visible ? "is-visible" : ""}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={style}
    >
      <div className="bottle-frame-inner">
        <div className="bottle-frame-media">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="bottle-frame-image"
          />
        </div>
        <div aria-hidden="true" className="bottle-frame-glow" />
        <div aria-hidden="true" className="bottle-frame-ring" />
      </div>
    </div>
  );
}
