import type { Metadata } from "next";
import Footer from "@/components/Footer";
import GalleryHero from "@/components/GalleryHero";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Roofing Gallery | Before & After Projects",
  description:
    "See our completed roofing projects across Manchester. Dramatic before and after transformations for residential and commercial properties.",
};

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <GalleryGrid />
      <Footer />
    </>
  );
}
