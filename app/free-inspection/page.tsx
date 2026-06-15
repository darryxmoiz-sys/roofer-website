import type { Metadata } from "next";
import Footer from "@/components/Footer";
import InspectionHero from "@/components/InspectionHero";
import InspectionForm from "@/components/InspectionForm";

export const metadata: Metadata = {
  title: "Free Roof Inspection Manchester | Book Online",
  description:
    "Book your FREE roof inspection in Manchester today. Our NFRC-registered surveyors will assess your roof and provide a full written report at no cost.",
};

export default function FreeInspectionPage() {
  return (
    <>
      <InspectionHero />
      <InspectionForm />
      <Footer />
    </>
  );
}
