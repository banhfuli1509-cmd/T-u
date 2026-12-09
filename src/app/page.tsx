import { BookingForm } from "@/components/BookingForm";
import { CarriagesSection } from "@/components/CarriagesSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ItinerarySection } from "@/components/ItinerarySection";
import { Navbar } from "@/components/Navbar";
import { PolicyFaq } from "@/components/PolicyFaq";
import { PricingCalculator } from "@/components/PricingCalculator";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-lacquer focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        Chuyển đến nội dung chính
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <CarriagesSection />
        <ItinerarySection />
        <PricingCalculator />
        <BookingForm />
        <PolicyFaq />
      </main>

      <Footer />
    </>
  );
}
