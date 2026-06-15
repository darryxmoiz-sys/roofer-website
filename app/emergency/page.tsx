import type { Metadata } from "next";
import Footer from "@/components/Footer";
import EmergencyHero from "@/components/EmergencyHero";
import EmergencyServices from "@/components/EmergencyServices";
import EmergencyContact from "@/components/EmergencyContact";

export const metadata: Metadata = {
  title: "Emergency Roof Repair Manchester | 24/7 Callout",
  description:
    "Emergency roofing in Manchester — storm damage, leaks, missing tiles, collapsed roofs. We respond within 2 hours, 24 hours a day, 7 days a week. Call now: 0161 123 4567.",
};

export default function EmergencyPage() {
  return (
    <>
      <EmergencyHero />
      <EmergencyServices />
      <EmergencyContact />
      <Footer />
    </>
  );
}
