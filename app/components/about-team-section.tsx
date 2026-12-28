import Image from "next/image";

import { teamMembers } from "../data/about-page";
import { scrollRevealClassName } from "../lib/tailwind-classes";
import { Reveal } from "./ui/reveal";
import { TypeHeading } from "./ui/type-heading";

export default function AboutTeamSection() {
  return (
    <section
      aria-labelledby="about-team-title"
      className={`${scrollRevealClassName} scroll-mt-[110px] bg-paper px-5 py-12 text-ink md:px-10 md:py-20`}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between md:mb-16">
          <div className="max-w-[500px]">
            <p className="font-display text-[clamp(22px,2.23vw,32px)] leading-none tracking-[-0.08em] text-ink-muted">
              The people behind JEKO
            </p>
            <p className="mt-3 max-w-[470px] font-body text-base leading-[1.4] tracking-[-0.03em]">
              JEKO is being built by people who care about the work, the clients
              and the studio we are becoming.
            </p>
          </div>
          <TypeHeading
            as="h2"
            label="Our Team"
            id="about-team-title"
            className="shrink-0 whitespace-nowrap font-display text-[clamp(42px,4.45vw,64px)] leading-none tracking-[-0.08em] sm:text-right"
          >
            Our Team
          </TypeHeading>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 110}>
              <article className="group relative aspect-[387/480] overflow-hidden rounded-lg bg-ink ring-1 ring-ink/10">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 285px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <svg
                    viewBox="0 0 387 480"
                    aria-hidden="true"
                    className="absolute inset-0 size-full text-mint/25 transition-transform duration-700 ease-out group-hover:scale-105"
                  >
                    <circle cx="193" cy="180" r="78" fill="currentColor" />
                    <path
                      d="M20 480c0-118 78-190 173-190s174 72 174 190z"
                      fill="currentColor"
                    />
                  </svg>
                )}
                <div className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-2 rounded-lg bg-deep-teal p-3.5 text-paper transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <h3 className="font-body text-xl font-medium leading-tight tracking-[-0.03em]">
                    {member.name}
                  </h3>
                  <p className="rounded-sm bg-mint px-2 py-1 font-body text-[13px] leading-snug tracking-[-0.02em] lg:text-xs">
                    {member.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
