"use client";
import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../../lib/use-in-view";

/** Fades and lifts its content into place on scroll. Stagger siblings with `delay` (ms). */
export function Reveal({
  children,
  className = "",
  delay = 0,
  section = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Slower, longer glide for a whole page section. */
  section?: boolean;
}) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-play={seen}
      className={`jk-reveal ${section ? "jk-reveal-section" : ""} ${className}`}
      style={{ "--jk-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
