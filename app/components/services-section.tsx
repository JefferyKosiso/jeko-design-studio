"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { services } from "../data/landing-page";
import { scrollRevealClassName } from "../lib/tailwind-classes";
import { useInView } from "../lib/use-in-view";
import ReadingLens from "./ui/reading-lens";
import { ArrowTextLink, ProjectCta } from "./ui/action-links";
import { Reveal } from "./ui/reveal";
import { TypeHeading } from "./ui/type-heading";

const projectEmail = "/contact";

export default function ServicesSection() {
  const [activeServiceIndex, setActiveServiceIndex] = useState<number>(0);
  const [gridRef, gridSeen] = useInView<HTMLDivElement>();
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [panel, setPanel] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  // Places the teal panel behind the active card. Uses layout offsets so a
  // reveal animation in progress does not skew the position.
  const measurePanel = useCallback(() => {
    const grid = gridRef.current;
    const card = cardRefs.current[activeServiceIndex];
    if (!grid || !card) return;
    let x = 0;
    let y = 0;
    let element: HTMLElement | null = card;
    while (element && element !== grid) {
      x += element.offsetLeft;
      y += element.offsetTop;
      element = element.offsetParent as HTMLElement | null;
    }
    setPanel({ x, y, width: card.offsetWidth, height: card.offsetHeight });
  }, [activeServiceIndex, gridRef]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    // Observing also reports the initial size.
    const observer = new ResizeObserver(measurePanel);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [gridRef, measurePanel]);

  // Without a mouse, the active card is the one nearest the middle of the screen.
  useEffect(() => {
    const touchQuery = window.matchMedia("(hover: none), (max-width: 767px)");
    let frame = 0;
    const activateNearest = () => {
      frame = 0;
      const bounds = gridRef.current?.getBoundingClientRect();
      if (!touchQuery.matches || !bounds) return;
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const middle = window.innerHeight * 0.45;
      let nearest = 0;
      let shortest = Infinity;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const { top, height } = card.getBoundingClientRect();
        const distance = Math.abs(top + height / 2 - middle);
        if (distance < shortest - 1) {
          shortest = distance;
          nearest = index;
        }
      });
      setActiveServiceIndex(nearest);
    };
    const schedule = () => {
      frame ||= window.requestAnimationFrame(activateNearest);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [gridRef]);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-[110px] bg-paper text-ink"
    >
      <div
        className={`${scrollRevealClassName} mx-auto max-w-[1200px] px-5 pb-[62px] pt-20 sm:px-6 xl:px-0 max-md:!animate-none max-md:pb-20 max-md:pt-12`}
      >
        <ReadingLens className="mx-auto max-w-[1200px]">
          <TypeHeading
            as="h1"
            label="JEKO is a strategic creative partner for businesses that want their brand to perform better."
            id="services-title"
            className="mx-auto w-full max-w-[1088px] text-center font-display text-[clamp(40px,6.25vw,96px)] font-semibold leading-[0.96] tracking-[-0.08em] max-md:text-[clamp(25px,7vw,34px)] max-md:leading-[1.08] max-md:tracking-[-0.065em]"
          >
            <span className="text-ink-muted">JEKO is a strategic </span>
            <span>creative</span>
            <br className="hidden md:block" />
            <br className="md:hidden" />
            <span>partner </span>
            <span className="text-ink-muted">for businesses that</span>
            <br className="hidden md:block" />
            <br className="md:hidden" />
            <span className="text-ink-muted">want their brand to</span>
            <br className="hidden md:block" />
            <br className="md:hidden" />
            <span className="inline-flex bg-[#02040F33] items-center justify-center whitespace-nowrap">
              <Image
                src="/images/services-marker-left.svg"
                alt=""
                aria-hidden="true"
                width={26}
                height={106}
                className="h-[1.1em] w-[0.27em] shrink-0 max-md:w-[0.22em]"
              />
              <span className="relative inline-block font-medium text-ink after:absolute after:bottom-[-0.1em] after:left-0 after:right-[9px]">
                perform better.
              </span>
              <Image
                src="/images/services-marker-right.svg"
                alt=""
                aria-hidden="true"
                width={26}
                height={109}
                className="h-[1.1em] w-[0.27em] shrink-0 max-md:w-[0.22em]"
              />
            </span>
          </TypeHeading>
        </ReadingLens>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-3 sm:mt-20 max-md:mt-12 max-md:flex-col max-md:gap-5">
          <ArrowTextLink href="#work">Explore our results</ArrowTextLink>
          <ProjectCta href={projectEmail} />
        </div>

        <div className="mt-24 grid gap-8 md:mt-[108px] md:grid-cols-[1.45fr_1fr] md:items-end md:gap-[87px] max-md:mt-16 max-md:gap-4">
          <div>
            <p className="font-body text-[32px] leading-8 tracking-[-0.08em] text-ink-muted max-md:text-2xl max-md:leading-tight">
              Our Services
            </p>
            <TypeHeading
              as="h2"
              label="Where Strategy becomes design"
              className="mt-5 font-display text-[clamp(38px,3.34vw,48px)] leading-none tracking-[-0.08em] text-ink max-md:mt-3 max-md:text-[clamp(22px,5.8vw,26px)] max-md:leading-[1.08] max-md:tracking-[-0.065em]"
            >
              Where Strategy becomes design
            </TypeHeading>
          </div>
          <p className="max-w-[477px] font-body text-xl leading-[1.3] tracking-[-0.04em] text-ink-muted max-md:text-lg max-md:leading-[1.4]">
            Transforming concepts into tangible success with expertise and
            dedication, every step of the way.
          </p>
        </div>

        {/*
          Services Grid Container:
          - Desktop: 3 columns x 2 rows with clear vertical & horizontal green dividing borders.
          - Mobile: Single column with persistent green horizontal dividing borders below each item,
            even when the card is hovered/active!
        */}
        <div
          ref={gridRef}
          className="relative mt-14 grid w-full grid-cols-1 md:mt-[65px] md:min-h-[524px] md:grid-cols-3 md:grid-rows-2 max-md:mt-8"
        >
          {panel && (
            <div
              aria-hidden="true"
              className={`jk-glide pointer-events-none absolute left-0 top-0 rounded-2xl bg-deep-teal shadow-md ${gridSeen ? "" : "opacity-0"}`}
              style={{
                width: panel.width,
                height: panel.height,
                transform: `translate(${panel.x}px, ${panel.y}px)`,
              }}
            />
          )}
          {services.map(({ title, description, icon: Icon }, index) => {
            const isActive = activeServiceIndex === index;
            const columnIndex = index % 3;
            const isTopRow = index < 3;
            const isLastMobileItem = index === services.length - 1;

            // Desktop border lines:
            // Top row items have border-b (horizontal green line).
            // First two columns have border-r (vertical green lines).
            const desktopBorders = `${isTopRow ? "md:border-b md:border-mint/40" : ""} ${
              columnIndex < 2 ? "md:border-r md:border-mint/40" : ""
            }`;

            // Mobile border line: persistent green horizontal line on every item (except last)
            const mobileBorder = !isLastMobileItem
              ? "border-b border-mint/40 pb-5 mb-5 md:border-b-0 md:pb-0 md:mb-0"
              : "pb-2 mb-2 md:pb-0 md:mb-0";

            // Spacing to keep the green hover card 38px away from the borders:
            const cellMargin = isTopRow
              ? "md:mb-[38px] md:mt-2"
              : "md:mt-[38px] md:mb-2";

            const columnMargin =
              columnIndex === 0
                ? "md:mr-[38px] md:ml-0"
                : columnIndex === 1
                  ? "md:mx-[19px]"
                  : "md:ml-[38px] md:mr-0";

            return (
              <div
                key={title}
                className={`relative flex flex-col justify-center ${desktopBorders} ${mobileBorder}`}
              >
                <Reveal
                  delay={columnIndex * 90}
                  className="flex flex-1 flex-col"
                >
                  <article
                    ref={(element) => {
                      cardRefs.current[index] = element;
                    }}
                    data-active={isActive}
                    onMouseEnter={() => setActiveServiceIndex(index)}
                    onFocus={() => setActiveServiceIndex(index)}
                    onClick={() => setActiveServiceIndex(index)}
                    className={`flex flex-1 flex-col rounded-2xl p-6 sm:p-7 md:p-6 lg:p-7 ${cellMargin} ${columnMargin}`}
                  >
                    <Icon
                      aria-hidden="true"
                      className={`size-10 shrink-0 text-mint transition-transform duration-500 ease-out ${
                        isActive ? "-translate-y-1 -rotate-6 scale-110" : ""
                      }`}
                    />
                    <div
                      className={`mt-6 max-w-[320px] transition-transform duration-500 ease-out ${isActive ? "translate-x-1" : ""}`}
                    >
                      <h3
                        className={`font-body text-[24px] font-medium leading-[1.18] tracking-[-0.04em] transition-colors duration-300 sm:text-[26px] ${
                          isActive ? "text-paper" : "text-ink"
                        }`}
                      >
                        {title}
                      </h3>
                      <p
                        className={`mt-2.5 font-body text-sm leading-[1.4] tracking-[-0.02em] transition-colors duration-300 ${
                          isActive ? "text-paper/90" : "text-ink-muted"
                        }`}
                      >
                        {description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
