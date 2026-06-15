import type { Metadata } from "next";
import Footer from "@/components/Footer";
import AboutHero from "@/components/AboutHero";
import AboutContent from "@/components/AboutContent";
import AccreditationBar from "@/components/AccreditationBar";

export const metadata: Metadata = {
  title: "About Pinnacle Roofing Manchester",
  description:
    "Family-run Manchester roofing company with over 20 years experience. NFRC registered, TrustMark approved. Meet the team behind Manchester's most trusted roofers.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutContent />
      <AccreditationBar />
      <Footer />
    </>
  );
}
