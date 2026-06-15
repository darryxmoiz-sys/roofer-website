import type { Metadata } from "next";
import Footer from "@/components/Footer";
import EmergencyBanner from "@/components/EmergencyBanner";
import ServicesHero from "@/components/ServicesHero";
import ServicesDetail from "@/components/ServicesDetail";

export const metadata: Metadata = {
  title: "Roofing Services Manchester",
  description:
    "Full range of roofing services in Manchester: tile & slate roofing, flat roofs, guttering, fascias, soffits, chimney repairs and 24/7 emergency callouts.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesDetail />
      <EmergencyBanner />
      <Footer />
    </>
  );
}
