import React from 'react';
import {
  Package, CreditCard, Users, BarChart2,
  UtensilsCrossed, ShoppingBag, Scissors
} from "lucide-react";

export const TOKENS = {
  colors: {
    navy: "#081121",
    navyMid: "#0d1a2e",
    indigo: "rgb(156 65 61)",
    indigoHov: "#8C3733",
    gold: "#C19A6B",
    teal: "#1DB8A3",
    coral: "#E25E7E",
    slate: {
      900: "#0f172a",
      700: "#334155",
      500: "#64748b",
      400: "#94a3b8",
      100: "#f1f5f9",
    }
  }
};

export const CONTENT = {
  nav: [
    { label: "Fitur", href: "#features" },
    { label: "Use Case", href: "#solutions" },
    { label: "Testimoni", href: "#testimonials" },
  ],
  stats: [
    { value: "100+", label: "Pengusaha Aktif" },
    { value: "50+", label: "Kota di Indonesia" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "< 5 Menit", label: "Waktu Setup" },
  ],
  tickerItems: [
    "POS Terpadu", "Manajemen Inventaris", "QRIS & E-Wallet", "Laporan Real-time",
    "Omnichannel Sync", "CRM & Loyalty", "Multi Cabang", "Kitchen Display"
  ],
  features: [
    {
      id: "inventory",
      icon: <Package className="w-6 h-6 text-[#a088ff]" />,
      title: "Manajemen Inventaris Pintar",
      desc: "Pantau pergerakan stok, kelola supplier, dan dapatkan notifikasi saat stok menipis secara real-time.",
      accent: TOKENS.colors.indigo,
      dark: true,
      colSpan: "lg:col-span-1",
      rowSpan: "lg:row-span-2",
      widget: (
        <div className="mt-8 bg-white/5 rounded-xl p-5 border border-white/10" aria-hidden="true">
          <p className="text-[10px] text-white/40 font-bold tracking-[0.1em] mb-3 uppercase font-display">Stok Alert</p>
          {[
            { name: "Coklat Putih", count: "3 tersisa", color: TOKENS.colors.coral },
            { name: "Kopi Susu Gula Aren", count: "12 tersisa", color: TOKENS.colors.gold },
            { name: "Red Velvet Latte", count: "28 tersisa", color: TOKENS.colors.teal }
          ].map((item) => (
            <div key={item.name} className="flex justify-between items-center mb-2.5 last:mb-0">
              <span className="text-sm text-white/60">{item.name}</span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{ color: item.color, backgroundColor: `${item.color}15` }}>
                {item.count}
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      id: "payment",
      icon: <CreditCard className="w-5 h-5 text-[#C19A6B]" />,
      title: "Pembayaran Terlengkap",
      desc: "Tunai, Kartu, QRIS, GoPay, OVO, Dana, dan lebih banyak lagi dari satu terminal.",
      tags: ["QRIS", "GoPay", "OVO", "Dana"],
      accent: TOKENS.colors.gold,
      colSpan: "lg:col-span-1"
    },
    {
      id: "loyalty",
      icon: <Users className="w-5 h-5 text-[#E25E7E]" />,
      title: "CRM & Loyalty",
      desc: "Poin loyalty, promo khusus, dan kenali pelanggan setia Anda secara mendalam.",
      accent: TOKENS.colors.coral,
      colSpan: "lg:col-span-1"
    },
    {
      id: "analytics",
      icon: <BarChart2 className="w-5 h-5 text-[#1DB8A3]" />,
      title: "Laporan & Analitik Menyeluruh",
      desc: "Produk terlaris, jam sibuk toko, laporan laba rugi instan dari smartphone Anda.",
      colSpan: "lg:col-span-2",
      accent: TOKENS.colors.teal,
      dark: true
    }
  ],
  useCases: [
    {
      id: "fnb",
      label: "Food & Beverage",
      icon: <UtensilsCrossed size={22} />,
      title: "Restoran & Kafe",
      color: TOKENS.colors.indigo,
      desc: "Sistem POS untuk alur F&B yang dinamis. Manajemen meja visual, modifikasi pesanan real-time, dan kitchen display system terintegrasi memastikan dapur dan kasir selalu sinkron.",
      features: ["Manajemen Meja Visual", "Kitchen Display System", "Modifikasi & Catatan Pesanan", "Split Bill & Merge Table", "Manajemen Resep & HPP"]
    },
    {
      id: "retail",
      label: "Retail & Minimarket",
      icon: <ShoppingBag size={22} />,
      title: "Butik & Swalayan",
      color: TOKENS.colors.gold,
      desc: "Dari butik fashion hingga minimarket modern. Dukungan penuh barcode scanner, cetak label harga otomatis, varian produk tanpa batas, dan manajemen multi-supplier.",
      features: ["Barcode Scanner & Label", "Varian Produk Tanpa Batas", "Multi-supplier Management", "Diskon & Promo Fleksibel", "Stok Opname Digital"]
    },
    {
      id: "service",
      label: "Jasa & Profesional",
      icon: <Scissors size={22} />,
      title: "Salon & Klinik",
      color: TOKENS.colors.teal,
      desc: "Solusi lengkap untuk bisnis berbasis layanan. Sistem reservasi/booking online, manajemen komisi karyawan, dan pengelolaan paket layanan yang mudah.",
      features: ["Sistem Booking Online", "Komisi Karyawan Otomatis", "Paket Layanan & Voucher", "Manajemen Antrian", "Kartu Member Digital"]
    }
  ],
  testimonials: [
    { q: "Sejak pakai Kala POS, antrean kasir jadi jauh lebih cepat dan rekap laporan keuangan di akhir bulan cuma butuh 1 klik. Operasional toko berubah total.", name: "Budi Santoso", role: "Owner, Kopi Senja", detail: "Retail F&B · 3 Cabang", initial: "BS", color: TOKENS.colors.indigo },
    { q: "Integrasi antara toko offline dan marketplace-nya juara. Saya tidak perlu lagi pusing update stok manual. Semua tersinkron otomatis dan akurat.", name: "Rina Melati", role: "Founder, Butik Rina", detail: "Fashion Retail · 5 Outlet", initial: "RM", color: TOKENS.colors.gold, dark: true },
    { q: "Dashboard analitiknya yang paling saya suka. Saya bisa tahu produk mana yang paling laris dan kapan waktu ramai toko, langsung dari HP saya.", name: "Arif Hidayat", role: "CEO, Dapur Nusantara", detail: "F&B Chain · 8 Cabang", initial: "AH", color: TOKENS.colors.teal },
  ],
  footerLinks: [
    { title: "Produk", items: ["Kala POS", "Manajemen Inventaris", "Laporan & Analitik", "CRM & Loyalty", "Integrasi"] },
    { title: "Bisnis", items: ["Retail & Fashion", "Food & Beverage", "Jasa & Klinik", "Enterprise", "Multi-cabang"] },
    { title: "Perusahaan", items: ["Tentang Kami", "Karir", "Hubungi Kami"] },
    { title: "Legal", items: ["Kebijakan Privasi", "Syarat & Ketentuan"] },
  ]
};
