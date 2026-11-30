import { BootPipelineSection } from "@/components/BootPipelineSection";
import { CompatibilitySection } from "@/components/CompatibilitySection";
import { DesktopHero } from "@/components/DesktopHero";
import { DynamicNotchSection } from "@/components/DynamicNotchSection";
import { Reveal } from "@/components/Reveal";
import { SpecsAndDownload } from "@/components/SpecsAndDownload";
import { TopBar } from "@/components/TopBar";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <main id="main-content" className="flex-1">
        <DesktopHero />
        <Reveal>
          <DynamicNotchSection />
        </Reveal>
        <Reveal>
          <CompatibilitySection />
        </Reveal>
        <Reveal>
          <BootPipelineSection />
        </Reveal>
        <Reveal>
          <SpecsAndDownload />
        </Reveal>
      </main>
    </>
  );
}
