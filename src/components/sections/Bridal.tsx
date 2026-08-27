import Reveal from "@/components/ui/Reveal";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { bridalJourney, bridalOccasions, waLink } from "@/data/site";

/** Dedicated luxury bridal section — dark, editorial, conversion-focused. */
export default function Bridal() {
  return (
    <section id="bridal" className="relative overflow-hidden bg-espresso text-ivory">
      {/* Occasion marquee */}
      <div className="border-b border-ivory/10 py-4" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...bridalOccasions, ...bridalOccasions].map((occasion, i) => (
            <span
              key={i}
              className="flex items-center gap-8 text-[11px] font-medium tracking-[0.35em] text-gold-light/60 uppercase"
            >
              {occasion}
              <span className="size-1 rotate-45 bg-gold/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Watermark */}
      <span
        aria-hidden="true"
        className="text-outline-gold pointer-events-none absolute -top-6 right-0 hidden font-serif text-[220px] italic select-none xl:block"
      >
        Bride
      </span>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 sm:px-8 sm:py-20 md:py-32 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.4em] text-gold-light uppercase">
              <span className="h-px w-8 bg-current opacity-60" />
              The Bridal Studio
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.12] text-balance md:text-5xl">
              Your Big Day Deserves Your{" "}
              <span className="text-gold-light italic">Best Look.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/70 md:text-base">
              From flawless bridal makeup to elegant hair styling and
              personalised beauty preparation, our bridal services are designed
              to make every moment unforgettable — for the bride, and for
              everyone celebrating with her.
            </p>
          </Reveal>

          {/* Journey */}
          <div className="mt-10 space-y-0">
            {bridalJourney.map((item, i) => (
              <Reveal key={item.step} delay={0.15 + i * 0.1}>
                <div className="flex gap-6 border-t border-ivory/10 py-6 last:border-b">
                  <span className="font-serif text-sm text-gold italic">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ivory/60">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
            <a
              href={waLink(
                "Hello Nikky Bawa Ladies Salon! I'd like to enquire about bridal services. My function date is: "
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Enquire for Bridal Services
              <ArrowRightIcon className="size-4" />
            </a>
            <a
              href={waLink("Hello Nikky Bawa Ladies Salon! I have a question about bridal bookings.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-ivory/30 text-ivory hover:bg-ivory/10"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp Us
            </a>
          </Reveal>
        </div>

        {/* Collage */}
        <Reveal direction="left" className="relative mx-auto w-full max-w-[340px] px-6 sm:px-0 sm:max-w-[500px]">
          <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl">
            <img
              src="/images/sig-bridal.jpg"
              alt="A bride in a red and gold lehenga with traditional jewellery, styled by the salon"
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -left-2 w-28 overflow-hidden rounded-2xl border-2 border-espresso shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] sm:-left-10 sm:w-48 sm:border-4">
            <img
              src="/images/sig-styling.jpg"
              alt="Elegant bridal hair styling being finished"
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] hover:scale-110"
            />
          </div>
          <div className="absolute -top-4 -right-1 w-20 overflow-hidden rounded-2xl border-2 border-espresso shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] sm:-right-6 sm:w-36 sm:border-4">
            <img
              src="/images/sig-beauty.jpg"
              alt="Pre-bridal luxury facial treatment"
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] hover:scale-110"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
