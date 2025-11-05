import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { InterestGrid } from "@/components/InterestGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { FeaturedMembers } from "@/components/FeaturedMembers";
import { SuccessStories } from "@/components/SuccessStories";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <InterestGrid />
      <HowItWorks />
      <FeaturedMembers />
      <SuccessStories />
      <CTASection />
      <Footer />
    </div>
  );
}
