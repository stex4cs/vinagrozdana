"use client";

import Link, { type LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";

type Props = Omit<LinkProps, "as"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    children: ReactNode;
  };

type StartViewTransition = (cb: () => void) => unknown;

export function ViewTransitionLink({ href, children, onClick, ...rest }: Props) {
  const router = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.button !== 0) return;
    if (typeof document === "undefined") return;
    const start = (
      document as unknown as { startViewTransition?: StartViewTransition }
    ).startViewTransition;
    if (typeof start !== "function") return;
    e.preventDefault();
    start.call(document, () => {
      router.push(typeof href === "string" ? href : href.toString());
    });
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
