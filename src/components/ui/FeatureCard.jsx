import { memo } from "react";
import Badge from "./Badge";

const FeatureCard = memo(({ f }) => {
  const { icon, title, desc, dark, colSpan, rowSpan, widget, tags, accent } = f;

  return (
    <div
      className={`group relative p-7 md:p-8 rounded-[32px] transition-all duration-700 hover:-translate-y-2 border overflow-hidden flex flex-col h-full ${dark
        ? "bg-[#081121] text-white border-white/5 shadow-2xl shadow-indigo-900/20"
        : "bg-slate-50 text-slate-900 border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50"
        } ${colSpan || ""} ${rowSpan || ""}`}
    >
      {/* Premium Glow Effect for Dark Cards */}
      {dark && (
        <div
          className="absolute -top-[20%] -right-[20%] w-[150%] h-[150%] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
          style={{
            background: `radial-gradient(circle at 70% 20%, ${accent}15 0%, transparent 60%)`,
          }}
        />
      )}

      <div className="relative z-10 flex flex-col h-full">
        {/* Icon Container */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-8 border transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${dark ? "bg-white/5 border-white/10 shadow-inner" : "bg-white border-slate-200 shadow-sm"
          }`}>
          {icon}
        </div>

        {/* Content */}
        <h3 className="text-xl md:text-2xl font-display font-extrabold mb-4 tracking-tight leading-tight">
          {title}
        </h3>
        <p className={`text-[15px] leading-relaxed mb-6 font-body ${dark ? "text-white/50" : "text-slate-500"
          }`}>
          {desc}
        </p>

        {/* Dynamic Widget Area */}
        {widget && (
          <div className="mt-2 mb-10 w-full">
            {widget}
          </div>
        )}

        {/* Tags / Badges */}
        {tags && (
          <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-100/50">
            {tags.map(t => (
              <Badge key={t} variant={dark ? "indigo" : "gold"} className="bg-opacity-50">
                {t}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Subtle Bottom Accent Line */}
      <div
        className="absolute bottom-0 left-0 h-1 transition-all duration-700 opacity-0 group-hover:opacity-100"
        style={{ backgroundColor: accent, width: "0%", groupHover: { width: "100%" } }} // Note: width logic handled by CSS below
      />
    </div>
  );
});

export default FeatureCard;
