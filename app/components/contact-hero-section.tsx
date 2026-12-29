import Image from "next/image";
import Link from "next/link";

import ArrowUpRight from "../assets/icons/arrow-up-right.svg";
import { TypeHeading } from "./ui/type-heading";
import { HeaderGrid } from "./ui/header-grid";

export default function ContactHeroSection() {
  return (
    <section
      aria-labelledby="contact-hero-title"
      className="bg-paper relative isolate mx-5 mt-5 overflow-hidden rounded-2xl px-5 text-ink md:px-0 max-md:mx-2 max-md:mt-2.5 max-md:rounded-xl"
    >
      <HeaderGrid />
      <div className="relative z-10 mx-auto grid min-h-[679px] max-w-[1200px] items-center gap-10 pt-[186px] pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(390px,465px)] lg:gap-[76px] max-md:min-h-0 max-md:pt-32 max-md:pb-12">
        <div className="max-w-[660px]">
          <TypeHeading
            as="h1"
            label="Start with the problem."
            id="contact-hero-title"
            className="font-display text-[clamp(58px,6.67vw,96px)] leading-[0.96] tracking-[-0.08em]"
          >
            Start with the problem.
          </TypeHeading>
          <p className="mt-7 max-w-[660px] font-body text-base leading-[1.37] tracking-[-0.02em] md:mt-8">
            Whether you’re building a new brand, improving your digital
            presence, launching a product, or working through a creative
            challenge you can’t quite name yet, tell us where you are, and where
            you want to go.
          </p>
          <Link
            href="#start-project"
            className="jk-btn group mt-12 inline-flex min-h-[62px] items-center gap-2.5 rounded-sm bg-mint px-5 font-action text-xl tracking-[-0.04em] text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
          >
            <span>Start a Project</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <Image
          src="/images/contact-problem-card.svg"
          alt="Hands reviewing design sketches with the caption: Good projects start with good questions. This is where we ask ours."
          width={465}
          height={405}
          priority
          sizes="(max-width: 1023px) calc(100vw - 64px), 465px"
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </section>
  );
}
