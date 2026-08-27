import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import {
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { site, waLink } from "@/data/site";

/** Premium contact block with map, directions, call and WhatsApp actions. */
export default function Contact() {
  return (
    <section id="contact" className="bg-ivory py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title={
            <>
              Find Us at{" "}
              <span className="text-gold-deep italic">Roshanpura</span>
            </>
          }
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Info + actions */}
          <Reveal direction="right" className="flex flex-col justify-between gap-10">
            <div className="space-y-7">
              <div className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep">
                  <MapPinIcon className="size-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-charcoal">
                    {site.name}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-taupe">
                    {site.addressLine1}
                    <br />
                    {site.addressLine2}, {site.addressCity}
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep">
                  <PhoneIcon className="size-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-charcoal">Phone</h3>
                  <a
                    href={site.phoneHref}
                    className="mt-1.5 block text-[15px] text-taupe transition hover:text-gold-deep"
                  >
                    {site.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-taupe/70 italic">
                    Call to confirm today&rsquo;s timings.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep">
                  <InstagramIcon className="size-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-charcoal">Instagram</h3>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 block font-serif text-[15px] text-gold-deep italic transition hover:text-charcoal"
                  >
                    {site.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-dark btn-sm"
              >
                <MapPinIcon className="size-4" />
                Get Directions
              </a>
              <a href={site.phoneHref} className="btn btn-gold btn-sm">
                <PhoneIcon className="size-4" />
                Call Now
              </a>
              <a
                href={waLink("Hello Nikky Bawa Ladies Salon!")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-sm"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal direction="left">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl border border-charcoal/10 bg-sand shadow-[0_30px_70px_-40px_rgba(34,29,25,0.4)]">
              {/* Offline/preview fallback shown beneath the iframe */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                <MapPinIcon className="size-8 text-gold-deep" />
                <p className="max-w-xs text-sm text-taupe">
                  {site.addressLine1}, {site.addressCity}
                </p>
              </div>
              <iframe
                title={`Map — ${site.name}, Roshanpura, Bhopal`}
                src={site.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0 [filter:grayscale(30%)_sepia(8%)]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
