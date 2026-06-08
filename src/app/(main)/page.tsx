import HeroSection from "@/components/landing/HeroSection";
import FeatureCarouselDemo from "@/components/landing/FeatureCarouselDemo";
import FeaturedTemplates from "@/components/landing/FeaturedTemplates";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyDigital from "@/components/landing/WhyDigital";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import ContactSection from "@/components/landing/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureCarouselDemo />
      <FeaturedTemplates />
      <HowItWorks />
      <WhyDigital />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}
