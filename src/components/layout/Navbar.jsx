import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "../ui/Button";
import { CONTENT } from "../../constants.jsx";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 py-4 ${scrolled || !isHome ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-100" : "bg-transparent"
        }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between" aria-label="Main Navigation">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" aria-label="Kala POS Home">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-lg group-hover:scale-110 transition-transform">K</div>
          <div className="hidden sm:block">
            <span className={`block font-display font-bold text-base leading-tight ${scrolled || !isHome ? "text-slate-900" : "text-white"}`}>Kala POS</span>
            <span className={`block text-[9px] uppercase tracking-widest ${scrolled || !isHome ? "text-slate-400" : "text-white/40"}`}>By Kala Studio</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {CONTENT.nav.map((link) => (
            <a
              key={link.label}
              href={isHome ? link.href : `/${link.href}`}
              className={`text-sm font-medium transition-colors ${scrolled || !isHome ? "text-slate-600 hover:text-primary" : "text-white/70 hover:text-white"}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          <Button size="sm" className="hidden sm:flex">Hubungi Kami</Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
