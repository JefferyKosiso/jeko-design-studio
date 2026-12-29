"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** A slow reader's pace. Fast scrolling never lights words quicker than this. */
const wordsPerSecond = 2.5;
const dimOpacity = 0.2;
/** How many words are part-lit at once, so the light glides instead of blinking. */
const softness = 1.6;

/**
 * Lights up every <ReadingWords> inside it, word by word and in order, as the
 * block scrolls towards the middle of the screen. Words stay lit once read.
 */
export function ReadingReveal({
  children,
  ...section
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const block = ref.current;
    if (!block) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = [...block.querySelectorAll<HTMLElement>(".jk-word")];
    const end = words.length + softness;
    let lit = 0;
    let frame = 0;
    let before = 0;

    const target = () => {
      const { top, bottom, height } = block.getBoundingClientRect();
      const view = window.innerHeight;
      if (bottom < 0) return Infinity;
      const start = view * 0.8;
      const finish = view * 0.42 - height / 2;
      const progress = (start - top) / (start - finish);
      return Math.min(1, Math.max(0, progress)) * end;
    };

    const step = (now: number) => {
      frame = 0;
      const goal = target();
      const seconds = before ? Math.min(now - before, 100) / 1000 : 0;
      before = now;
      lit =
        goal === Infinity
          ? end
          : Math.max(lit, Math.min(goal, lit + seconds * wordsPerSecond));
      words.forEach((word, index) => {
        const amount = Math.min(1, Math.max(0, (lit - index) / softness));
        word.style.opacity = String(dimOpacity + (1 - dimOpacity) * amount);
      });
      if (lit >= end) stop();
      else if (lit < goal) frame = window.requestAnimationFrame(step);
      else before = 0;
    };
    const wake = () => {
      frame ||= window.requestAnimationFrame(step);
    };
    const stop = () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      window.cancelAnimationFrame(frame);
    };

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    wake();
    return stop;
  }, []);

  return (
    <section ref={ref} {...section}>
      {children}
    </section>
  );
}

export function ReadingWords({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="jk-word">{word}</span>
    </span>
  ));
}
