import HeroSection from "@/components/landing/HeroSection";
import FeaturedTemplates from "@/components/landing/FeaturedTemplates";
import { SplineDemo } from "@/components/landing/SplineDemo";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyDigital from "@/components/landing/WhyDigital";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import ContactSection from "@/components/landing/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedTemplates />
      <SplineDemo />
      <HowItWorks />
      <WhyDigital />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}
