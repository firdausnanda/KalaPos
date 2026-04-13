import { memo } from "react";
import Badge from "./Badge";

const SectionHeading = memo(({ badge, title, subtitle, light = false, className = "" }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {badge && <Badge variant={light ? "indigo" : "gold"}>{badge}</Badge>}
      <h2 className={`text-3xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.1] ${light ? "text-slate-900" : "text-white"}`}>
        {title}
      </h2>
      {subtitle && <p className={`max-w-xl text-lg leading-relaxed ${light ? "text-slate-500" : "text-slate-400/80"}`}>{subtitle}</p>}
    </div>
  );
});

export default SectionHeading;
