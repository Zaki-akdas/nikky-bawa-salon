import { WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/data/site";

/** Desktop floating WhatsApp button with a soft pulse ring. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hello Nikky Bawa Ladies Salon! I'd like to enquire about your services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_18px_40px_-14px_rgba(31,174,84,0.7)] transition-transform duration-300 hover:scale-110 md:flex"
    >
      <span
        aria-hidden="true"
        className="animate-pulse-ring absolute inset-0 rounded-full bg-wa"
      />
      <WhatsAppIcon className="relative size-6" />
    </a>
  );
}
