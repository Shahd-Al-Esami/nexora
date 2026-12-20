import { useEffect } from "react";
import AboutHero from "../components/sections/about/AboutHero";
import WhoWeAre from "../components/sections/about/WhoWeAre";
import VisionMission from "../components/sections/about/VisionMission";
import OurValues from "../components/sections/about/OurValues";
import WhyNexora from "../components/sections/about/WhyNexora";
import FinalCta from "../components/sections/about/FinalCta";
import MetaPage from "../components/SEO/MetaPage";
import InstructorsCarousel from "../components/sections/about/InstructorsCarousel";
import CommunitySection from "../components/sections/about/CommunitySection";

export default function About() {
  useEffect(() => {
    document.title = "About Us — Nexora | Learn Beyond Limits";
  }, []);

  return (
    
    <div className="font-sans text-[#102A56]">
      <MetaPage
      title="About Us | Nexora"
  description="Learn about Nexora's mission, values, and industry mentors helping learners build job-ready skills."
        canonical={`https://nexora-52j.pages.dev/about`}
        lang="en"
        dir="ltr"
        locale="en_US"
      />
      <AboutHero />
      <WhoWeAre />
      <VisionMission />
      <OurValues />

      <WhyNexora />
      <CommunitySection />
<InstructorsCarousel />

      <FinalCta />
    </div>
  );
}