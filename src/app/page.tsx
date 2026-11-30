import { BootPipelineSection } from "@/components/BootPipelineSection";
import { CompatibilitySection } from "@/components/CompatibilitySection";
import { DesktopHero } from "@/components/DesktopHero";
import { DynamicNotchSection } from "@/components/DynamicNotchSection";
import { SpecsAndDownload } from "@/components/SpecsAndDownload";
import { TopBar } from "@/components/TopBar";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <main id="main-content" className="flex-1">
        <DesktopHero />
        <DynamicNotchSection />
        <BootPipelineSection />
        <CompatibilitySection />
        <SpecsAndDownload />
      </main>
    </>
  );
}
