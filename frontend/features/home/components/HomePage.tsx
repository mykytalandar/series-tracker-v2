import HowItWorksSection from "./HowItWorksSection";
import FeaturesSection from "./FeaturesSection";
import HeroSection from "./HeroSection";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-[30px]">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
    </div>
  );
}
