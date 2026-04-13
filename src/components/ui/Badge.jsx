import { memo } from "react";

const Badge = memo(({ children, variant = "gold", className = "", ...props }) => {
  const colors = {
    gold: "bg-[#C19A6B]/10 border-[#C19A6B]/30 text-[#C19A6B]",
    indigo: "bg-[#9C413D]/10 border-[#9C413D]/30 text-[#9C413D]",
  };
  return (
    <span 
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-bold tracking-wider uppercase font-display ${colors[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
});

export default Badge;
