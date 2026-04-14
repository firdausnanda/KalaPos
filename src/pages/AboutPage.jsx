import React from "react";
import { TOKENS } from "../constants";
import { Users, Target, Rocket, Heart } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-slate-900 leading-tight mb-6">
              Memberdayakan <span className="text-primary italic">Masa Depan</span> Digital UMKM Indonesia.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Kala POS lahir dari keinginan untuk menyederhanakan kompleksitas operasional bisnis. Kami percaya bahwa teknologi terbaik adalah teknologi yang tidak terlihat, namun dampaknya terasa setiap hari.
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full -z-0 opacity-10">
            <div className="w-full h-full bg-primary/20 blur-[120px] rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
               <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                    <div className="flex items-center justify-center h-full">
                        <div className="p-8 bg-white/40 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl group-hover:scale-110 transition-transform duration-500">
                             <Rocket className="w-16 h-16 text-primary" />
                        </div>
                    </div>
               </div>
               {/* Floating Badge */}
               <div className="absolute -bottom-6 -right-6 p-6 bg-white rounded-2xl shadow-xl border border-slate-100 max-w-[240px]">
                    <div className="flex gap-4 items-center">
                        <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
                            <Heart className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-sm font-semibold text-slate-800">Dibuat dengan cinta untuk pengusaha lokal.</p>
                    </div>
               </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                Visi & Misi Kami
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 leading-tight">
                Menciptakan Ekosistem Bisnis yang Inklusif dan Efisien.
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Misi Utama</h3>
                    <p className="text-slate-600">Menyediakan alat digital yang handal bagi setiap pengusaha untuk mengelola, mengembangkan, dan mengoptimalkan bisnis mereka tanpa hambatan teknis.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Fokus Komunitas</h3>
                      <p className="text-slate-600">Membangun komunitas pengusaha yang tangguh melalui edukasi teknologi dan dukungan teknis yang manusiawi.</p>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Nilai-Nilai Inti Kami</h2>
            <p className="text-slate-400">Prinsip yang membimbing setiap baris kode yang kami tulis dan setiap layanan yang kami berikan.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Inovasi Praktis", desc: "Kami tidak hanya mengejar tren, tapi menciptakan solusi yang benar-benar menyelesaikan masalah harian Anda.", icon: <Rocket className="w-6 h-6" /> },
              { title: "Transparansi", desc: "Kejujuran adalah fondasi kami. Tidak ada biaya tersembunyi, tidak ada janji yang tidak bisa kami tepati.", icon: <Users className="w-6 h-6" /> },
              { title: "Keamanan Mutlak", desc: "Data Anda adalah aset paling berharga. Kami melindunginya dengan standar keamanan industri tertinggi.", icon: <Target className="w-6 h-6" /> }
            ].map((value, idx) => (
              <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </section>

      {/* Team CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
            <div className="p-12 md:p-16 bg-gradient-to-br from-primary to-indigo-900 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Siap Tumbuh Bersama Kami?</h2>
                    <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
                        Ribuan pengusaha telah mempercayakan operasional bisnis mereka kepada Kala POS. Sekarang giliran Anda untuk melangkah lebih jauh.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <button className="px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">Mulai Sekarang</button>
                        <button className="px-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/20 backdrop-blur-sm">Hubungi Tim Kami</button>
                    </div>
                </div>

                {/* Decorative blob */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
