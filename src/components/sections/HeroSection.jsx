import { ArrowRight, Play } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { CONTENT } from "../../constants.jsx";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#081121] flex flex-col justify-center pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-40" aria-hidden="true" />

      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] bg-gold-600/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8 animate-fade-up">
            <Badge variant="gold">
              <span className="bg-[#C19A6B] text-[#081121] px-1.5 py-0.5 rounded text-[9px] mr-2">NEW</span>
              Kala POS 2.0 is Here
            </Badge>

            <h1 className="text-5xl md:text-7xl lg:text-[84px] font-display font-extrabold text-white leading-[1] tracking-tight">
              Satu Platform POS untuk{" "}
              <span className="font-serif italic font-normal text-[#C19A6B]">Kembangkan</span> Bisnis Anda
            </h1>

            <div className="flex items-center gap-4">
              <div className="w-12 h-[2px] bg-[#C19A6B]/40" />
              <p className="font-serif italic text-2xl md:text-3xl text-white/40">di Segala Kala.</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 animate-fade-up" style={{ animationDelay: "200ms" }}>
            <p className="text-lg text-white/50 leading-relaxed font-body max-w-lg">
              Tinggalkan cara lama. Jual produk Anda di toko fisik, online shop, hingga marketplace
              dengan satu sistem terpusat dari Kala Studio Digital.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button icon={ArrowRight}>Coba Gratis 14 Hari</Button>
              <Button variant="secondary" icon={Play}>Jadwalkan Demo</Button>
            </div>

            <p className="text-xs text-white/30 flex items-center gap-4">
              <span>✓ Tanpa kartu kredit</span>
              <span className="w-1 h-1 bg-white/20 rounded-full" />
              <span>✓ Setup 5 menit</span>
              <span className="w-1 h-1 bg-white/20 rounded-full" />
              <span>Dipercaya <b className="text-[#C19A6B]">100+</b> pengusaha</span>
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-white/10 animate-fade-up" style={{ animationDelay: "400ms" }}>
          {CONTENT.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-display font-extrabold text-white">{stat.value}</div>
              <div className="text-sm text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
