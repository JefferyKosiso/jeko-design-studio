"use client";
import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../../lib/use-in-view";

/** Fades and lifts its content into place on scroll. Stagger siblings with `delay` (ms). */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-play={seen}
      className={`jk-reveal ${className}`}
      style={{ "--jk-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
