"use client";

import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import GeneratorSection from "@/components/sections/GeneratorSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <GeneratorSection />
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <FeaturesSection />
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <HowItWorksSection />
      <Footer />
    </main>
  );
}
