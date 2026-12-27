"use client";

import { useEffect, useState } from "react";
import { TemplateProps } from "@/templates/types";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import AmbientBackground from "./components/AmbientBackground";
import FloatingPetals from "./components/FloatingPetals";
import MouseGlow from "./components/MouseGlow";
import HeroSection from "./sections/HeroSection";
import CountdownSection from "./sections/CountdownSection";
import FamilyBlessings from "./sections/FamilyBlessings";
import FunctionsSection from "./sections/FunctionsSection";
import EventDetails from "./sections/EventDetails";
import VenueSection from "./sections/VenueSection";
import RSVPSection from "./sections/RSVPSection";
import CraftedBySection from "./sections/CraftedBySection";
import FooterSection from "./sections/FooterSection";

import { initial } from "../shared/helpers";
import { MusicButton } from "../shared/Interactive";
import "./original.css"; // The scoped CSS file we created

export default function RoyalMandalaTemplate(props: TemplateProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const sections = ["hero", "event", "venue", "rsvp"];
    const observers: IntersectionObserver[] = [];
    const options = { threshold: 0.2, rootMargin: "-10% 0px -10% 0px" };

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(id);
        }
      }, options);

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isLoading]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="royal-mandala-template">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" brideName={props.brideName} groomName={props.groomName} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen bg-[#1a0508] text-[#FFF8EE] font-serif overflow-x-clip antialiased">
          <AmbientBackground />
          <FloatingPetals />
          <MouseGlow />
          <ScrollProgress />
          <Navbar activeSection={activeSection} onNavigate={scrollToSection} initials={initial(props.brideName) + initial(props.groomName)} />

          <main>
            <HeroSection {...props} />
            <CountdownSection {...props} />
            <FamilyBlessings {...props} />
            <FunctionsSection {...props} />
            <EventDetails {...props} />
            <VenueSection {...props} />
            <RSVPSection {...props} />
            <CraftedBySection />
            <FooterSection {...props} />
          </main>
          <MusicButton src={props.music} />
        </div>
      )}
    </div>
  );
}
