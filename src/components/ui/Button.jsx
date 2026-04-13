import { memo } from "react";

const Button = memo(({ variant = "primary", size = "md", children, className = "", icon: Icon, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-display font-semibold transition-all duration-300 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group";
  
  const variants = {
    primary: `bg-[rgb(156,65,61)] text-white hover:bg-[#8C3733] shadow-lg shadow-red-900/20 active:scale-[0.98]`,
    secondary: `bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-md`,
    outline: `bg-transparent text-slate-900 border-2 border-slate-200 hover:border-primary hover:text-primary`,
    ghost: `bg-transparent text-slate-600 hover:bg-slate-100`,
    dark: `bg-slate-900 text-white hover:bg-black`,
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-[15px]",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
      {Icon && <Icon size={18} className="transition-transform group-hover:translate-x-1" />}
    </button>
  );
});

export default Button;
