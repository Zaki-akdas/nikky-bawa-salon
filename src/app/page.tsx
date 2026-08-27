import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Signature from "@/components/sections/Signature";
import Bridal from "@/components/sections/Bridal";
import Gallery from "@/components/sections/Gallery";
import InstagramSection from "@/components/sections/InstagramSection";
import Offers from "@/components/sections/Offers";
import Testimonials from "@/components/sections/Testimonials";
import Appointment from "@/components/sections/Appointment";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Signature />
        <Bridal />
        <Gallery />
        <InstagramSection />
        <Offers />
        <Testimonials />
        <Appointment />
        <Contact />
      </main>
      <Footer />
      {/* Spacer so the sticky mobile action bar never covers footer content */}
      <div
        aria-hidden="true"
        className="h-[calc(3.5rem+env(safe-area-inset-bottom))] md:hidden"
      />
      <MobileActionBar />
      <FloatingWhatsApp />
    </>
  );
}
