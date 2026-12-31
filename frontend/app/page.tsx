
import HeroSection from "@/components/home/HeroSection";
import ResearchSection from "@/components/home/ResearchSection";
import ClinicalSystem from "@/components/home/ClinicalSystem";
import AudienceSection from "@/components/home/AudienceSection";
import RecentNewsSection from "@/components/home/RecentNewsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <ResearchSection />

      <ClinicalSystem />

      <AudienceSection />

      <RecentNewsSection />
    </main>
  );
}
