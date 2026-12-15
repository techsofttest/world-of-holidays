import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { FloatingContact } from "@/components/global/FloatingContact";
import { HeroSection } from "@/components/home/HeroSection";
import { WeeklyDealsSection } from "@/components/home/WeeklyDealsSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { TrustSection } from "@/components/home/TrustSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ContactSection } from "@/components/home/ContactSection";
import { domesticPackages, internationalPackages } from "@/data/homeData";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <PackagesSection
        id="international-packages"
        title="Popular International Packages"
        description="Handpicked overseas holidays across Asia, Europe and the Middle East."
        items={internationalPackages}
        bgClass="bg-white"
        viewAllHref="/packages?type=international"
      />
      <WeeklyDealsSection />
      <PackagesSection
        id="domestic-packages"
        title="Popular Domestic Packages"
        description="Curated escapes across Kerala, Kashmir, Rajasthan and the Andaman Islands."
        items={domesticPackages}
        bgClass="bg-white"
        viewAllHref="/packages?type=domestic"
      />
      <DestinationsSection />
      <AboutSection />
      <TestimonialsSection />
      <GallerySection />
      <ContactSection />
      <TrustSection />
      <Footer />
      <FloatingContact />
    </main>
  );
}
