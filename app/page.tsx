import HeroSection from "@/components/HeroSection";
import TrustCounterBar from "@/components/TrustCounterBar";
import ServicesGrid from "@/components/ServicesGrid";
import RoofSafetyChecklist from "@/components/RoofSafetyChecklist";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import WhyChooseUs from "@/components/WhyChooseUs";
import FinancingBanner from "@/components/FinancingBanner";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import AccreditationBar from "@/components/AccreditationBar";
import EmergencyBanner from "@/components/EmergencyBanner";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustCounterBar />
      <ServicesGrid />
      <RoofSafetyChecklist />
      <BeforeAfterSlider />
      <WhyChooseUs />
      <FinancingBanner />
      <TestimonialCarousel />
      <AccreditationBar />
      <EmergencyBanner />
      <Footer />
    </>
  );
}
