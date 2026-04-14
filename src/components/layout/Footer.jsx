import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { CONTENT } from "../../constants.jsx";

const Footer = () => {
  return (
    <footer className="bg-[#0d1a2e] pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 lg:gap-8 mb-20">
          <div className="col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-lg">K</div>
              <span className="font-display font-bold text-lg text-white">Kala POS</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Platform POS modern untuk bisnis retail, F&B, dan jasa profesional di seluruh Indonesia.
            </p>
          </div>

          {CONTENT.footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-[11px] uppercase tracking-[0.16em] text-white/30 mb-6">{col.title}</h4>
              <ul className="space-y-4">
                {col.items.map((link) => (
                  <li key={link}>
                    {link === "Tentang Kami" ? (
                      <Link to="/about" className="text-sm text-white/50 hover:text-white transition-colors">
                        {link}
                      </Link>
                    ) : (
                      <a 
                        href="#" 
                        onClick={(e) => {
                          e.preventDefault();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-sm text-white/50 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-xs text-white/20">© 2024 Kala Studio Digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
