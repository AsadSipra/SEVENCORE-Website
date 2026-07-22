import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Phase 5 section components — built in order below
import HeroSection from "@/components/sections/HeroSection";
import TheProblemSection from "@/components/sections/TheProblemSection";
import TheSolutionSection from "@/components/sections/TheSolutionSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import InternshipCategoriesSection from "@/components/sections/InternshipCategoriesSection";
import InternshipTracksSection from "@/components/sections/InternshipTracksSection";
import WhatInternsExperienceSection from "@/components/sections/WhatInternsExperienceSection";
import WhyTechnerLabSection from "@/components/sections/WhyTechnerLabSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhoShouldApplySection from "@/components/sections/WhoShouldApplySection";
import ApplyCTASection from "@/components/sections/ApplyCTASection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TheProblemSection />
      <TheSolutionSection />
      <HowItWorksSection />
      <InternshipCategoriesSection />
      <InternshipTracksSection />
      <WhatInternsExperienceSection />
      <WhyTechnerLabSection />
      <TestimonialsSection />
      <WhoShouldApplySection />
      <ApplyCTASection />
      <ContactSection />
      <Footer />
    </main>
  );
}
