import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, waLink } from "@/data/site";

/** Sticky mobile bottom action bar: WhatsApp | Call | Book. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div className="grid grid-cols-3 border-t border-gold/25 bg-charcoal/95 pb-[max(env(safe-area-inset-bottom),0px)] backdrop-blur-xl">
        <a
          href={waLink("Hello Nikky Bawa Ladies Salon! I'd like to enquire.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 flex-col items-center justify-center gap-1 text-ivory/85 active:bg-ivory/10"
        >
          <WhatsAppIcon className="size-5 text-wa" />
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase">
            WhatsApp
          </span>
        </a>
        <a
          href={site.phoneHref}
          className="flex min-h-14 flex-col items-center justify-center gap-1 border-x border-ivory/10 text-ivory/85 active:bg-ivory/10"
        >
          <PhoneIcon className="size-5 text-gold-light" />
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase">
            Call
          </span>
        </a>
        <a
          href="#appointment"
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-white active:bg-ivory/10"
        >
          <span className="font-serif text-base leading-none italic">B</span>
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
            Book
          </span>
        </a>
      </div>
    </div>
  );
}
