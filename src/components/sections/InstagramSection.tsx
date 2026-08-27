import Reveal from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/icons";
import { instagramPosts, site } from "@/data/site";

/** Instagram-inspired grid linking to the salon's profile. */
export default function InstagramSection() {
  return (
    <section className="border-y border-charcoal/10 bg-cream py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nikky Bawa Ladies Salon on Instagram"
            className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-gold-deep via-gold to-gold-light text-white shadow-[0_16px_36px_-14px_rgba(160,127,69,0.7)] transition hover:scale-105"
          >
            <InstagramIcon className="size-6" />
          </a>
          <h2 className="mt-6 font-serif text-4xl text-charcoal md:text-5xl">
            Follow Our <span className="text-gold-deep italic">Beauty Journey</span>
          </h2>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-serif text-lg text-gold-deep italic transition hover:text-charcoal"
          >
            {site.instagramHandle}
          </a>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {instagramPosts.map((post, i) => (
            <Reveal key={post.src + i} delay={i * 0.06}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View on Instagram: ${post.alt}`}
                className="group relative block overflow-hidden rounded-xl"
              >
                <img
                  src={post.src}
                  alt={post.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/45 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <InstagramIcon className="size-7 text-white" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-12">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold-outline"
          >
            <InstagramIcon className="size-4" />
            Follow on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
