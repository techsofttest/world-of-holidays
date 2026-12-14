import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { FloatingContact } from "@/components/global/FloatingContact";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { WeeklyDealsSection } from "@/components/home/WeeklyDealsSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { AboutSection } from "@/components/home/AboutSection";
import { TrustSection } from "@/components/home/TrustSection";
import { MarqueeBanner } from "@/components/home/MarqueeBanner";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ContactSection } from "@/components/home/ContactSection";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#051422]">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <WeeklyDealsSection />
      <DestinationsSection />
      <PackagesSection />
      <AboutSection />
      <TrustSection />
      <MarqueeBanner />
      <TestimonialsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <FloatingContact />
    </main>
  );
}
