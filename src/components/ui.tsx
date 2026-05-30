import { cn } from "@/utils/cn";
import { Loader2 } from "lucide-react";
import { forwardRef } from "react";

type Variant = "gold" | "outline" | "ghost" | "muted";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: React.ReactNode;
}

const variants: Record<Variant, string> = {
  gold: "bg-gold text-[#0A0A0A] hover:brightness-110 hover:shadow-[0_0_30px_rgba(197,162,62,0.35)] active:scale-[0.98]",
  outline: "border border-gold/25 text-gold hover:bg-gold/5 hover:border-gold/60",
  ghost: "text-text hover:bg-surface-active",
  muted: "bg-surface text-text-2 hover:bg-surface-active border border-border",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "gold", size = "md", loading, icon, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-wide transition-all duration-200",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:brightness-100 disabled:hover:shadow-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      <span>{children}</span>
    </button>
  )
);
Button.displayName = "Button";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface/60 backdrop-blur-sm",
        className
      )}
      {...props}
    />
  );
}

type BadgeVariant = "green" | "red" | "gold" | "muted" | "violet";

export function Badge({
  variant = "muted",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}) {
  const v: Record<BadgeVariant, string> = {
    green: "bg-green/10 text-green border-green/30",
    red: "bg-red/10 text-red border-red/30",
    gold: "bg-gold/10 text-gold border-gold/30",
    violet: "bg-violet/10 text-violet border-violet/30",
    muted: "bg-surface-active text-text-2 border-border",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest",
        v[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={inputId} className="block text-xs uppercase tracking-widest text-text-2 font-medium">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full h-12 px-4 bg-surface border border-border rounded-md text-text placeholder:text-text-muted",
            "focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors",
            error && "border-red",
            className
          )}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p className="text-xs text-red">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3 text-xs uppercase tracking-ultra-wide text-text-2", className)}>
      <span className="h-px w-8 bg-gold" />
      {children}
    </div>
  );
}
