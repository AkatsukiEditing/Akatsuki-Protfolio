import * as React from "react";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full overflow-hidden group";
    
    const sizeStyles = {
      sm: "px-5 py-2 text-sm",
      md: "px-7 py-3 text-base",
      lg: "px-9 py-4 text-lg",
    };

    const variantStyles = {
      primary: "bg-primary text-primary-foreground hover:shadow-glow hover:scale-105 border border-primary shadow-[0_0_15px_hsl(var(--neon)/0.5)]",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105 border border-border",
      outline: "",
    };

    if (variant === "outline") {
      return (
        <button
          ref={ref}
          className={cn(
            baseStyles,
            sizeStyles[size],
            "bg-transparent text-foreground",
            className
          )}
          {...props}
        >
          {/* Neon animated gradient border */}
          <span 
            // className="absolute inset-0 rounded-full p-[1px]"
            style={{
              background: "linear-gradient(90deg, hsl(180 100% 50%), hsl(180 100% 70%), hsl(180 100% 50%))",
              backgroundSize: "200% 100%",
            }}
          >
            <span className="absolute inset-[2px] rounded-full bg-background transition-colors duration-300 group-hover:bg-card" />
          </span>
          
          {/* Animated neon gradient on hover */}
          <span 
            className="absolute inset-0 rounded-full p-[2px] opacity-0 group-hover:opacity-50 transition-opacity duration-300"
            style={{
              background: "linear-gradient(90deg, hsl(180 100% 50%), hsl(180 100% 70%), hsl(180 100% 50%))",
              backgroundSize: "200% 100%",
              animation: "gradient-shift 2s linear infinite",
              boxShadow: "0 0 20px hsl(180 100% 50% / 0.6)",
            }}
          >
            <span className="absolute inset-[1px] rounded-full bg-background" />
          </span>
          
          <span className="relative z-10">{children}</span>
        </button>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

GradientButton.displayName = "GradientButton";

export { GradientButton };
