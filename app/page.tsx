import ContactCtaSection from "./components/contact-cta-section";
import FeaturedWorksSection from "./components/featured-works-section";
import HeroSection from "./components/hero-section";
import PhilosophySection from "./components/philosophy-section";
import ServicesSection from "./components/services-section";
import SiteFooter from "./components/site-footer";
import TestimonialsSection from "./components/testimonials-section";
import { Reveal } from "./components/ui/reveal";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <Reveal section>
          <ServicesSection />
        </Reveal>
        <Reveal section>
          <FeaturedWorksSection />
        </Reveal>
        <div className="h-7.5 w-full hidden lg:block bg-black"></div>
        <Reveal section>
          <PhilosophySection />
        </Reveal>
        <Reveal section>
          <TestimonialsSection />
        </Reveal>
        <Reveal section>
          <ContactCtaSection />
        </Reveal>
      </main>
      <Reveal section>
        <SiteFooter />
      </Reveal>
    </>
  );
}
