import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { serviceCategories, waLink } from "@/data/site";

/** Elegant service-category grid with image cards. */
export default function Services() {
  return (
    <section id="services" className="bg-cream py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Crafted for Every Facet of{" "}
              <span className="text-gold-deep italic">You</span>
            </>
          }
          description="Four decades of specialisation across hair, skin, nails and makeup — every service delivered with the care Nikky Bawa is known for."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceCategories.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.12} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-all duration-500 sm:hover:-translate-y-2 sm:hover:shadow-[0_30px_60px_-30px_rgba(34,29,25,0.35)]">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                  <span className="absolute top-4 left-4 font-serif text-sm text-gold-light italic">
                    {category.index}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                    {category.tagline}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-charcoal">
                    {category.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                    {category.description}
                  </p>

                  <ul className="mt-5 grid flex-1 grid-cols-2 gap-x-4 gap-y-2 border-t border-charcoal/10 pt-5">
                    {category.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-2 text-[12.5px] leading-snug text-espresso/80"
                      >
                        <span
                          className="mt-[7px] size-1 shrink-0 rotate-45 bg-gold"
                          aria-hidden="true"
                        />
                        {service}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(
                      `Hello Nikky Bawa Ladies Salon! I'd like to enquire about ${category.name} services.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-charcoal uppercase transition-colors hover:text-gold-deep"
                  >
                    Enquire Now
                    <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
