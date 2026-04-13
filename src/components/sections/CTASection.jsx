import { ArrowRight } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const CTASection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto rounded-[48px] bg-[#081121] overflow-hidden relative p-12 md:p-24 text-center">
        <div className="absolute inset-0 dot-grid opacity-20" aria-hidden="true" />
        <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-gold-600/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <Badge variant="gold">Mulai Gratis Hari Ini</Badge>
          <h2 className="text-4xl md:text-7xl font-display font-extrabold text-white leading-[1.05] tracking-tight">
            Siap untuk Membawa Bisnis Anda ke <span className="font-serif italic font-normal text-[#C19A6B]">Level Berikutnya?</span>
          </h2>
          <p className="text-lg text-white/50 leading-relaxed font-body">
            Jangan biarkan sistem yang rumit menghambat pertumbuhan bisnis Anda. Bergabunglah dengan ribuan pengusaha sukses lainnya hari ini.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button size="lg" className="px-10" icon={ArrowRight}>Hubungi Kami Sekarang</Button>
          </div>
          <p className="text-sm text-white/30 pt-4">14 hari gratis · Tanpa kartu kredit · Batalkan kapan saja</p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
