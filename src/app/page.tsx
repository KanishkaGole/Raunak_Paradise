import HeroSection from "@/components/sections/HeroSection";
import BuildingShowcase from "@/components/sections/BuildingShowcase";
import VideoSection from "@/components/sections/VideoSection";
import AmenitiesSection from "@/components/sections/AmenitiesSection";
import GallerySection from "@/components/sections/GallerySection";
import CommitteeSection from "@/components/sections/CommitteeSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <BuildingShowcase />
      <VideoSection />
      <AmenitiesSection />
      <GallerySection />
      <CommitteeSection />
      <ContactSection />
    </main>
  );
}
