import { useState } from "react";
import { ChevronRight, ArrowRight } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { CONTENT } from "../../constants.jsx";

const UseCaseSection = () => {
  const [active, setActive] = useState(0);
  const [ref, isVisible] = useIntersectionObserver();
  const activeCase = CONTENT.useCases[active];

  return (
    <section ref={ref} id="solutions" className="py-32 px-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-dark opacity-40" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">

          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <SectionHeading
              badge="Use Cases"
              title={<>Apapun Bisnis Anda, <span className="font-serif italic font-normal text-slate-700">Kala Punya Solusinya.</span></>}
              light
              className="mb-10"
            />

            <div className="space-y-3">
              {CONTENT.useCases.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActive(i)}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl transition-all text-left border-2 ${active === i
                      ? "bg-white border-primary shadow-xl shadow-red-900/5 translate-x-2"
                      : "bg-transparent border-transparent hover:bg-white/50 grayscale hover:grayscale-0"
                    }`}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${c.color}15`, color: c.color }}>
                    {c.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-extrabold text-slate-900 leading-none">{c.label}</p>
                    <p className="text-xs text-slate-400 mt-1">{c.title}</p>
                  </div>
                  {active === i && <ChevronRight size={18} className="text-primary" />}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div key={active} className="bg-white rounded-[40px] p-8 md:p-14 shadow-2xl shadow-slate-200/50 border border-slate-100 animate-fade-up">
              <Badge className="mb-8" style={{ color: activeCase.color, backgroundColor: `${activeCase.color}10`, borderColor: `${activeCase.color}30` }}>
                {activeCase.icon} <span className="ml-2">{activeCase.label} — {activeCase.title}</span>
              </Badge>
              <p className="text-xl text-slate-600 font-body leading-relaxed mb-10">{activeCase.desc}</p>

              <div className="grid sm:grid-cols-2 gap-4 mb-12">
                {activeCase.features.map(f => (
                  <div key={f} className="flex items-center gap-3">
                    {/* Note: CheckCircle2 is missing here, I'll add the dynamic check circle icon if needed or just use a standard one */}
                    <span className="text-[15px] font-semibold text-slate-900 flex items-center gap-3">
                      <span style={{ color: activeCase.color }}>✓</span> {f}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-10 border-t border-slate-100 flex flex-wrap gap-4">
                <Button style={{ backgroundColor: activeCase.color }} icon={ArrowRight}>Coba Solusi {activeCase.label}</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCaseSection;
