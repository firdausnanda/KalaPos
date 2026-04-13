import { Star } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { CONTENT } from "../../constants.jsx";

const Testimonials = () => {
  const [ref, isVisible] = useIntersectionObserver();
  return (
    <section ref={ref} id="testimonials" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <SectionHeading
              badge="Testimoni"
              title={<>Mereka yang Sudah <span className="font-serif italic font-normal">Bertransformasi Bersama Kala.</span></>}
              subtitle="Lebih dari 100 pengusaha Indonesia telah memilih Kala POS sebagai tulang punggung operasional mereka."
              light
            />
            <div className="grid grid-cols-3 gap-4">
              {[["100+", "Pengguna"], ["50+", "Kota"], ["4.9★", "Rating"]].map(([v, l]) => (
                <div key={l} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="font-display font-extrabold text-xl text-slate-900 leading-none">{v}</div>
                  <div className="text-[11px] text-slate-400 mt-1 uppercase font-bold tracking-wider">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {CONTENT.testimonials.map((t, idx) => (
              <div key={idx} className={`p-8 md:p-10 rounded-[32px] border shadow-sm transition-all hover:scale-[1.02] ${t.dark ? "bg-[#081121] text-white border-white/5" : "bg-slate-50 border-slate-100"
                }`}>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-[#C19A6B] text-[#C19A6B]" />)}
                </div>
                <blockquote className={`text-xl font-medium font-body leading-relaxed mb-8 ${t.dark ? "text-white/80" : "text-slate-700"}`}>
                  "{t.q}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-sm border-2"
                    style={{ borderColor: `${t.color}40`, backgroundColor: `${t.color}15`, color: t.color }}>
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-display font-bold text-slate-900 dark:text-white leading-none">{t.name}</p>
                    <p className={`text-sm mt-1 ${t.dark ? "text-white/40" : "text-slate-400"}`}>{t.role} · {t.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
