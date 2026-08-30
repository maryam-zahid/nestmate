import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import ProblemsSection from "@/components/landing/problems-section";
import FeaturesSection from "@/components/landing/features-section";
import HowItWorksSection from "@/components/landing/how-it-works-section";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <ProblemsSection />

        <FeaturesSection />

        <HowItWorksSection />
      </main>
    </>
  );
}