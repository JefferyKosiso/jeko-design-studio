"use client";

import Image from "next/image";
import { useState } from "react";

import ArrowRightLight from "../assets/icons/arrow-right-light.svg";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "../data/landing-page";
import { Reveal } from "./ui/reveal";
import { TypeHeading } from "./ui/type-heading";

export default function SelectedWorkSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Branding & Design");

  const visibleGridProjects = projects.filter(
    (project) =>
      project.category === activeCategory ||
      project.additionalCategories?.includes(activeCategory),
  );

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-title"
      className="scroll-mt-[90px] bg-paper px-5 py-14 text-ink sm:px-8 md:py-24 lg:px-12 xl:px-0"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Header row: title + category filters */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <TypeHeading
            as="h2"
            label="Selected work"
            id="selected-work-title"
            className="font-display text-[clamp(32px,4.5vw,56px)] leading-none tracking-[-0.06em] text-ink"
          >
            Selected work
          </TypeHeading>

          <div
            role="group"
            aria-label="Filter selected work by category"
            className="-mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-2 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:flex-wrap"
          >
            {projectCategories.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-sm px-4 font-body text-sm tracking-[-0.035em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${
                    selected
                      ? "bg-mint font-medium text-paper"
                      : "text-ink hover:bg-mint/10"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          {visibleGridProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
              {visibleGridProjects.map((project, index) => (
                <Reveal key={project.title} delay={(index % 2) * 110}>
                  <article className="group relative aspect-[1.48/1] w-full overflow-hidden rounded-2xl bg-ink shadow-sm transition-all duration-300 hover:shadow-xl">
                    {/* Clean Background Image */}
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1240px) 50vw, 600px"
                      priority={index < 2}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/*
                      Dark Teal Overlay Card — ALWAYS there, not animated from down.
                      Matches Figma Image 4.
                    */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-deep-teal p-4 text-paper sm:inset-x-4 sm:bottom-4 sm:p-5 md:inset-x-5 md:bottom-5 md:p-6">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.04em] text-paper sm:text-2xl md:text-[28px]">
                          {project.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 font-body text-xs leading-snug tracking-[-0.02em] text-paper/85 sm:text-sm md:text-base">
                          {project.summary}
                        </p>
                      </div>

                      <a
                        href={`mailto:cd.jeko.co@gmail.com?subject=${encodeURIComponent(
                          `Request ${project.title} case study`,
                        )}`}
                        className="group/link inline-flex shrink-0 items-center gap-1.5 font-action text-xs underline underline-offset-4 text-paper transition-colors hover:text-mint sm:gap-2 sm:text-sm md:text-base"
                      >
                        <span className="whitespace-nowrap">
                          See Case study
                        </span>
                        <ArrowRightLight
                          aria-hidden="true"
                          className="size-4 shrink-0 transition-transform duration-300 group-hover/link:translate-x-1 sm:size-5"
                        />
                      </a>
                    </div>

                    {/* Accessible Full-Card Link */}
                    <a
                      href={`mailto:cd.jeko.co@gmail.com?subject=${encodeURIComponent(
                        `Request ${project.title} case study`,
                      )}`}
                      aria-label={`Ask JEKO about the ${project.title} case study`}
                      className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-mint"
                    />
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-mint/30 px-6 py-16 text-center">
              <p className="font-body text-lg text-ink-muted">
                More work in this discipline is on its way.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
