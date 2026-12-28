"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "../data/landing-page";
import ArrowRightDark from "../assets/icons/arrow-right-dark.svg";
import ArrowRightLight from "../assets/icons/arrow-right-light.svg";
import { Reveal } from "./ui/reveal";

const mobilePresentationQuery = "(max-width: 767px)";

function subscribeToMobilePresentation(callback: () => void) {
  const mediaQuery = window.matchMedia(mobilePresentationQuery);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getMobilePresentation() {
  return window.matchMedia(mobilePresentationQuery).matches;
}

function getServerMobilePresentation() {
  return false;
}

export default function FeaturedWorksSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Branding & Design");
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedProjectImages, setFailedProjectImages] = useState<Set<string>>(
    () => new Set(),
  );

  const isMobilePresentation = useSyncExternalStore(
    subscribeToMobilePresentation,
    getMobilePresentation,
    getServerMobilePresentation,
  );

  const visibleProjects = projects.filter(
    (project) =>
      project.category === activeCategory ||
      project.additionalCategories?.includes(activeCategory),
  );
  const activeProject = visibleProjects[activeIndex];

  function selectCategory(category: ProjectCategory) {
    setActiveCategory(category);
    setActiveIndex(0);
  }

  if (isMobilePresentation) {
    return (
      <section
        id="work"
        aria-labelledby="work-title"
        className="scroll-mt-[90px] bg-paper px-5 pb-12 pt-10 text-ink"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="font-body text-base leading-5 tracking-[-0.04em] text-ink-muted">
            Featured Works
          </p>
          <h2
            id="work-title"
            className="mt-4 max-w-[380px] font-display text-[clamp(34px,9vw,44px)] leading-[1.04] tracking-[-0.07em]"
          >
            <span>Built for Impact, </span>
            <span className="text-ink-muted">Designed with purpose</span>
          </h2>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-7 -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-2 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {projectCategories.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectCategory(category)}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-sm px-4 font-body text-[13px] tracking-[-0.035em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${selected ? "bg-mint text-paper font-medium" : "text-ink hover:bg-mint/10"}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Right-aligned "View all projects ->" on mobile */}
          <div className="mt-4 flex justify-end">
            <a
              href="#all-projects-mobile"
              className="group inline-flex min-h-11 items-center gap-2 font-action text-base tracking-[-0.04em] underline underline-offset-4 transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>View all projects</span>
              <ArrowRightDark
                aria-hidden="true"
                className="size-5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div
            id="all-projects-mobile"
            aria-label="Featured case studies"
            className="mt-5 flex flex-col gap-4"
          >
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project, index) => (
                <Reveal key={project.title}>
                  <article className="group relative aspect-[1.5/1] w-full overflow-hidden rounded-xl bg-ink shadow-md">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 767px) calc(100vw - 40px), 1200px"
                      priority={index === 0}
                      className="object-cover"
                    />

                    {/* Overlay card - it is there, does not animate from down */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-lg bg-deep-teal p-3.5 text-paper">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.04em] text-paper sm:text-xl">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 font-body text-xs leading-snug tracking-[-0.02em] text-paper/85 sm:text-sm">
                          {project.summary}
                        </p>
                      </div>

                      <a
                        href={`mailto:cd.jeko.co@gmail.com?subject=${encodeURIComponent(
                          `Request ${project.title} case study`,
                        )}`}
                        className="group/link inline-flex shrink-0 items-center gap-1 font-action text-xs underline underline-offset-4 text-paper sm:text-sm"
                      >
                        <span className="whitespace-nowrap">
                          See Case study
                        </span>
                        <ArrowRightLight
                          aria-hidden="true"
                          className="size-3.5 shrink-0"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))
            ) : (
              <p className="py-6 font-body text-base leading-relaxed text-ink-muted">
                More work in this discipline is on its way.
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Desktop view
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-[110px] bg-paper pb-12 pt-10 text-ink md:pb-16 md:pt-[39px]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-170px)] max-w-[1200px] flex-col px-5 sm:px-6 lg:px-0 max-md:min-h-0">
        <div className="grid shrink-0 gap-8 lg:grid-cols-[464px_1fr] lg:gap-4">
          <div>
            <p className="font-body text-[32px] leading-8 tracking-[-0.08em] text-ink-muted">
              Featured Works
            </p>
            <h2
              id="work-title"
              className="mt-5 max-w-[464px] font-display text-[clamp(38px,3.34vw,48px)] leading-none tracking-[-0.08em]"
            >
              Built for Impact, Designed with purpose
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto pb-1 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap"
            >
              {projectCategories.map((category) => {
                const selected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectCategory(category)}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-sm px-4 font-body text-sm tracking-[-0.04em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint sm:min-h-[52px] sm:text-base ${selected ? "bg-mint text-paper font-medium" : "text-ink hover:bg-mint hover:text-paper"}`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <a
              href="#all-projects"
              className="group inline-flex items-center gap-2 font-action text-lg tracking-[-0.04em] underline underline-offset-4 transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>View all projects</span>
              <ArrowRightDark
                aria-hidden="true"
                className="size-6 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        <div
          id="all-projects"
          aria-live="polite"
          aria-label="Featured case studies"
          className="relative mt-8 flex min-h-0 flex-1 scroll-mt-[110px] flex-col justify-center md:mt-7"
        >
          {activeProject ? (
            <article
              key={activeProject.title}
              aria-label={`${activeIndex + 1} of ${visibleProjects.length}: ${activeProject.title}`}
              className="group relative h-[min(62vh,600px)] min-h-[360px] animate-[fade-up_400ms_ease-out_both] overflow-hidden rounded-2xl max-md:h-[min(50vh,460px)] max-md:min-h-[360px]"
            >
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                width={1200}
                height={600}
                sizes="(max-width: 768px) calc(100vw - 40px), 1200px"
                priority={activeProject.title === "Kacxs Energy"}
                unoptimized={activeProject.image.endsWith(".svg")}
                onError={() => {
                  setFailedProjectImages((failed) =>
                    new Set(failed).add(activeProject.image),
                  );
                }}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
              {failedProjectImages.has(activeProject.image) && (
                <div
                  role="status"
                  className="absolute inset-0 flex items-center justify-center bg-deep-teal px-6 text-center text-paper"
                >
                  <span className="font-display text-4xl tracking-[-0.06em]">
                    {activeProject.title}
                  </span>
                </div>
              )}
              {activeProject.categoryLabel ? (
                <div className="absolute bottom-[6.7%] left-[3.3%] flex w-[min(36%,430px)] flex-col rounded-lg bg-deep-teal p-5 text-paper sm:p-8 max-md:bottom-[4%] max-md:left-[4%] max-md:w-[min(86%,400px)] max-md:p-4">
                  <span className="w-fit rounded-sm bg-mint px-4 py-2 font-body text-sm leading-5 tracking-[-0.03em] sm:text-base">
                    {activeProject.categoryLabel}
                  </span>
                  <h3 className="mt-5 font-display text-[clamp(28px,4vw,48px)] leading-none tracking-[-0.06em]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-[1.3] tracking-[-0.04em] sm:text-xl">
                    {activeProject.summary}
                  </p>
                  <a
                    href={`mailto:cd.jeko.co@gmail.com?subject=${encodeURIComponent(`Request ${activeProject.title} case study`)}`}
                    className="group/link mt-7 inline-flex w-fit items-center gap-3 font-action text-base underline underline-offset-4 transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint sm:text-xl"
                  >
                    <span>See Case study</span>
                    <ArrowRightLight
                      aria-hidden="true"
                      className="size-5 transition-transform group-hover/link:translate-x-1"
                    />
                  </a>
                </div>
              ) : (
                <a
                  href={`mailto:cd.jeko.co@gmail.com?subject=${encodeURIComponent(`Request ${activeProject.title} case study`)}`}
                  aria-label={`Ask JEKO about the ${activeProject.title} case study`}
                  className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-mint"
                />
              )}
            </article>
          ) : (
            <p className="rounded-2xl border border-mint/40 px-6 py-12 text-center font-body text-lg text-ink-muted">
              More work in this discipline is on its way.
            </p>
          )}
        </div>

        {visibleProjects.length > 1 && (
          <div className="mt-4 flex shrink-0 items-center justify-end gap-3">
            <p
              className="mr-auto font-body text-sm text-ink-muted"
              aria-live="off"
            >
              Project {activeIndex + 1} of {visibleProjects.length}
            </p>
            <button
              type="button"
              aria-label="Previous featured project"
              onClick={() => setActiveIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-mint hover:bg-mint hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              <ArrowRightDark
                aria-hidden="true"
                className="size-5 rotate-180"
              />
            </button>
            <button
              type="button"
              aria-label="Next featured project"
              onClick={() => setActiveIndex(activeIndex + 1)}
              disabled={activeIndex === visibleProjects.length - 1}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-mint hover:bg-mint hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              <ArrowRightDark aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
