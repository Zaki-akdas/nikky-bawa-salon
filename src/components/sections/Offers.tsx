import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon, ClockIcon, SparkleIcon } from "@/components/ui/icons";
import { offers, waLink } from "@/data/site";

/** Latest-offers cards. Intentionally price-free — details on enquiry. */
export default function Offers() {
  return (
    <section id="offers" className="bg-ivory py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Latest Offers"
          title={
            <>
              Moments Made a Little{" "}
              <span className="text-gold-deep italic">More Special</span>
            </>
          }
          description="Seasonal packages and in-salon specials. Details and pricing are shared personally — enquire and we'll put together the right package for you."
        />

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {offers.map((offer, i) => (
            <Reveal key={offer.title} delay={i * 0.1} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(34,29,25,0.35)]">
                {/* Gold top line */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold to-gold-light transition-transform duration-500 group-hover:scale-x-100"
                />
                <SparkleIcon className="size-5 text-gold transition-transform duration-500 group-hover:rotate-90" />
                <h3 className="mt-5 font-serif text-[22px] leading-snug text-charcoal">
                  {offer.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-taupe">
                  {offer.description}
                </p>
                <p className="mt-5 flex items-center gap-2 border-t border-charcoal/10 pt-4 text-[11px] font-medium tracking-[0.14em] text-taupe uppercase">
                  <ClockIcon className="size-3.5 text-gold-deep" />
                  {offer.validity}
                </p>
                <a
                  href={waLink(`Hello Nikky Bawa Ladies Salon! I'd like to know more about: ${offer.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-gold-deep uppercase transition hover:text-charcoal"
                >
                  Enquire on WhatsApp
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-10 text-center text-xs text-taupe/80 italic">
            Package details, inclusions and pricing are shared on enquiry — this
            section can be updated anytime with the salon&rsquo;s current offers.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
