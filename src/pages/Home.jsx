import { useEffect } from "react";
import CategoriesSection from "../components/sections/home/CategoriesSection";
import CtaSection from "../components/sections/home/CtaSection";
import FeaturedCourses from "../components/sections/home/FeaturedCourses";
import HeroSection from "../components/sections/home/HeroSection";
import MarqueeStrip from "../components/sections/home/MarqueeStrip";
import WhyNexora from "../components/sections/home/WhyNexora";
import MetaPage from "../components/SEO/MetaPage"


export default function Home() {
  
  useEffect(() => {
    document.title = "Nexora | Learn Beyond Limits";
  }, []);

  return (
    <>
 <MetaPage
  title="Nexora | Learn Beyond Limits"
  description="Expert-led courses in programming, design, and marketing, with flexible learning, real projects, and certificates that count."
  canonical="https://nexora-52j.pages.dev/"
  lang="en"
  dir="ltr"
  locale="en_US"
/>
      <HeroSection />
      <MarqueeStrip />
      <FeaturedCourses />
      <CategoriesSection />
      <WhyNexora />
      <CtaSection /> 
    </>
  );
}