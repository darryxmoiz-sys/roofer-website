import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ContactHero from "@/components/ContactHero";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact Pinnacle Roofing Manchester",
  description:
    "Get in touch with Pinnacle Roofing Manchester. Call, email or visit us. Free quotes on all roofing work across Greater Manchester.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactContent />
      <Footer />
    </>
  );
}
