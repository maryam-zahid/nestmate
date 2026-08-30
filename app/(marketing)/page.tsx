import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import ProblemsSection from "@/components/landing/problems-section";
import FeaturesSection from "@/components/landing/features-section";
import HowItWorksSection from "@/components/landing/how-it-works-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import CTASection from "@/components/landing/cta-section";
import Footer from "@/components/landing/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <ProblemsSection />

        <FeaturesSection />

        <HowItWorksSection />

        <TestimonialsSection />

        <CTASection />
      </main>

      <Footer />
    </>
  );
}