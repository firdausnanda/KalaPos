import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import BrandTicker from "./components/sections/BrandTicker";
import FeaturesBento from "./components/sections/FeaturesBento";
import UseCaseSection from "./components/sections/UseCaseSection";
import Testimonials from "./components/sections/Testimonials";
import CTASection from "./components/sections/CTASection";
import Footer from "./components/layout/Footer";

/* ─── EXTERNAL ASSETS ────────────────────────────────────────────── */
import "./kala-pos.css";

export default function App() {
  return (
    <div className="noise-overlay relative selection:bg-primary/30">
      <Navbar />
      <main>
        <HeroSection />
        <BrandTicker />
        <FeaturesBento />
        <UseCaseSection />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
