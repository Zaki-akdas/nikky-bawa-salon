import {
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/icons";
import { navLinks, serviceCategories, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:gap-12 sm:px-8 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        {/* Brand */}
        <div>
          <p className="font-serif text-2xl tracking-[0.14em] text-ivory">
            NIKKY&nbsp;BAWA
          </p>
          <p className="mt-2 text-[10px] font-medium tracking-[0.5em] text-gold uppercase">
            Ladies Salon
          </p>
          <p className="mt-5 font-serif text-[15px] text-gold-light italic">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/55">
            A trusted ladies beauty salon in the heart of Bhopal — serving
            women with premium hair, beauty and bridal services since 1982.
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
            className="mt-6 inline-flex size-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/70 transition hover:border-gold hover:bg-gold hover:text-white"
          >
            <InstagramIcon className="size-4.5" />
          </a>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <h3 className="text-[11px] font-semibold tracking-[0.35em] text-ivory/90 uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ivory/55 transition hover:text-gold-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.35em] text-ivory/90 uppercase">
            Services
          </h3>
          <ul className="mt-5 space-y-2.5">
            {serviceCategories.map((category) => (
              <li key={category.id}>
                <a
                  href="#services"
                  className="text-sm text-ivory/55 transition hover:text-gold-light"
                >
                  {category.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#bridal"
                className="text-sm text-ivory/55 transition hover:text-gold-light"
              >
                Bridal Makeup
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.35em] text-ivory/90 uppercase">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 text-ivory/55 transition hover:text-gold-light"
              >
                <PhoneIcon className="size-4 shrink-0 text-gold" />
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3 text-ivory/55">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                {site.addressLine1}, {site.addressLine2},
                <br />
                {site.addressCity}
              </span>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ivory/55 transition hover:text-gold-light"
              >
                <InstagramIcon className="size-4 shrink-0 text-gold" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-[10px] text-ivory/40 sm:flex-row sm:gap-3 sm:px-8 sm:py-6 sm:text-xs">
          <p>
            © 2026 {site.name}. All Rights Reserved.
          </p>
          <p className="tracking-[0.25em] uppercase">
            Beauty • Hair • Makeup • Bridal
          </p>
        </div>
      </div>
    </footer>
  );
}
