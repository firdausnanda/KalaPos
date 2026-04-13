import { CONTENT } from "../../constants.jsx";

const BrandTicker = () => (
  <div className="bg-[#081121] border-y border-white/5 py-3 overflow-hidden" aria-hidden="true">
    <div className="flex animate-ticker whitespace-nowrap">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex gap-16 px-8 items-center">
          {CONTENT.tickerItems.map((item) => (
            <span key={item} className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em] flex items-center gap-4">
              {item} <span className="text-[#C19A6B]">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default BrandTicker;
