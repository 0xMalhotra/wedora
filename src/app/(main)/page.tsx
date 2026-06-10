import HeroSection from "@/components/landing/HeroSection";
import FeaturedTemplates from "@/components/landing/FeaturedTemplates";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyDigital from "@/components/landing/WhyDigital";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import ContactSection from "@/components/landing/ContactSection";
import Pricing from "@/components/landing/Pricing";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedTemplates />
      <HowItWorks />
      <WhyDigital />
      <Pricing />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}
