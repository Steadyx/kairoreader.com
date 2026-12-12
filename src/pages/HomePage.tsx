import { onCleanup, onMount } from "solid-js";
import { mountParallax } from "../lib/parallax";
import { CoverageSection } from "../components/home/CoverageSection";
import { FaqSection } from "../components/home/FaqSection";
import { FinalCtaSection } from "../components/home/FinalCtaSection";
import { FormatsSection } from "../components/home/FormatsSection";
import { GallerySection } from "../components/home/GallerySection";
import { HeroSection } from "../components/home/HeroSection";
import { OpenSourceSection } from "../components/home/OpenSourceSection";
import { PrivacySection } from "../components/home/PrivacySection";
import { ReadingExperienceSection } from "../components/home/ReadingExperienceSection";

export function HomePage() {
  let main!: HTMLElement;
  onMount(() => onCleanup(mountParallax(main)));

  return (
    <main ref={main}>
      <HeroSection />
      <ReadingExperienceSection />
      <GallerySection />
      <FormatsSection />
      <div class="project-section">
        <div class="content-wrap split">
          <PrivacySection />
          <OpenSourceSection />
        </div>
      </div>
      <FaqSection />
      <CoverageSection />
      <FinalCtaSection />
    </main>
  );
}
