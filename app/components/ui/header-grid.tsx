import type { CSSProperties } from "react";

/** Same grid drawn from sharp to soft. Each layer fades into the next across the banner. */
const layers = [
  { blur: 0, line: 1, strength: 1, mask: "#000, #000 12%, transparent 45%" },
  {
    blur: 0.8,
    line: 2,
    strength: 0.75,
    mask: "transparent 12%, #000 36%, transparent 62%",
  },
  {
    blur: 2,
    line: 4,
    strength: 0.65,
    mask: "transparent 36%, #000 62%, transparent 88%",
  },
  { blur: 4, line: 7, strength: 0.6, mask: "transparent 60%, #000 90%" },
];

/** Banner grid: vertical lines soften downwards, horizontal lines soften to the right. */
export function HeaderGrid() {
  return (
    <div aria-hidden="true" className="jk-grid">
      {(["to right", "to bottom"] as const).flatMap((draw) =>
        layers.map(({ blur, line, strength, mask }) => (
          <span
            key={`${draw}-${blur}`}
            style={
              {
                "--jk-draw": draw,
                "--jk-width": `${line}px`,
                "--jk-offset": `${39 - (line - 1) / 2}px`,
                opacity: strength,
                filter: blur ? `blur(${blur}px)` : undefined,
                maskImage: `linear-gradient(${draw === "to right" ? "to bottom" : "to right"}, ${mask})`,
              } as CSSProperties
            }
          />
        )),
      )}
    </div>
  );
}
