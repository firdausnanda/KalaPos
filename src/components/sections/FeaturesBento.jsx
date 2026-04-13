import SectionHeading from "../ui/SectionHeading";
import FeatureCard from "../ui/FeatureCard";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { CONTENT } from "../../constants.jsx";

const FeaturesBento = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section ref={ref} id="features" className={`py-32 px-6 bg-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          badge="Fitur Unggulan" 
          title={<>Ekosistem Lengkap untuk <span className="text-primary">Memaksimalkan Penjualan.</span></>}
          subtitle="Kala POS bukan sekadar kasir digital. Ini sistem operasi bisnis lengkap yang dirancang untuk pasar Indonesia."
          light
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {CONTENT.features.map((f) => (
            <FeatureCard key={f.id} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesBento;
