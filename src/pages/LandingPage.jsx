import HeroSection from "../components/sections/HeroSection";
import BrandTicker from "../components/sections/BrandTicker";
import FeaturesBento from "../components/sections/FeaturesBento";
import UseCaseSection from "../components/sections/UseCaseSection";
import Testimonials from "../components/sections/Testimonials";
import CTASection from "../components/sections/CTASection";

const LandingPage = () => {
  return (
    <>
      <HeroSection />
      <BrandTicker />
      <FeaturesBento />
      <UseCaseSection />
      <Testimonials />
      <CTASection />
    </>
  );
};

export default LandingPage;
