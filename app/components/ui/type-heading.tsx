"use client";
import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { useInView } from "../../lib/use-in-view";

type Props = {
  as?: "h1" | "h2" | "h3";
  id?: string | null;
  /** Set by ReadingLens on its mirrored copy. */
  "aria-hidden"?: boolean;
  className?: string;
  /** Accessible name. Needed because the letters are split into spans. */
  label: string;
  /** Existing heading markup: text, coloured spans, line breaks and images all work. */
  children: ReactNode;
};

/** Types a heading letter by letter the first time it is seen. Layout never shifts. */
export function TypeHeading({
  as: Tag = "h2",
  id,
  className = "",
  label,
  children,
  "aria-hidden": hidden,
}: Props) {
  const [ref, seen] = useInView<HTMLHeadingElement>();
  const total = countChars(children);
  const step = Math.min(
    42,
    Math.max(14, Math.round(1900 / Math.max(total, 1))),
  );
  let i = 0;

  const split = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        return Array.from(String(child)).map((ch, k) => {
          const index = i++;
          return (
            <span
              key={k}
              className="jk-c"
              data-last={index === total - 1 ? "" : undefined}
              style={{ "--i": index } as CSSProperties}
            >
              {ch}
            </span>
          );
        });
      }
      if (isValidElement(child)) {
        const el = child as ReactElement<{ children?: ReactNode }>;
        return el.props.children == null
          ? el
          : cloneElement(el, undefined, split(el.props.children));
      }
      return child;
    });

  return (
    <Tag
      ref={ref}
      id={id ?? undefined}
      aria-label={label}
      aria-hidden={hidden}
      data-play={seen}
      className={`jk-type ${className}`}
      style={
        {
          "--jk-step": `${step}ms`,
          "--jk-end": `${total * step}ms`,
        } as CSSProperties
      }
    >
      <span aria-hidden="true">{split(children)}</span>
    </Tag>
  );
}

function countChars(node: ReactNode): number {
  let n = 0;
  Children.forEach(node, (c) => {
    if (typeof c === "string" || typeof c === "number")
      n += Array.from(String(c)).length;
    else if (isValidElement(c))
      n += countChars(
        (c as ReactElement<{ children?: ReactNode }>).props.children,
      );
  });
  return n;
}
