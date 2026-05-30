import { cn } from "@/utils/cn";

interface MonogramProps {
  size?: number;
  className?: string;
  showText?: boolean;
}

/** IKTAJ GROUP monogram: geometric I pillar + G shield/arch wrapping it */
export function Monogram({ size = 40, className, showText = false }: MonogramProps) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="IKTAJ GROUP monogram"
      >
        <defs>
          <linearGradient id="ig-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0C26A" />
            <stop offset="50%" stopColor="#C5A23E" />
            <stop offset="100%" stopColor="#8a7028" />
          </linearGradient>
        </defs>
        {/* Outer shield/arch (G) */}
        <path
          d="M 20 50 A 30 30 0 0 1 50 20 L 50 20 A 30 30 0 0 1 80 50 L 80 58 L 62 58 L 62 50 A 12 12 0 0 0 50 38 L 50 38 A 12 12 0 0 0 38 50 L 38 50 A 12 12 0 0 0 50 62 L 80 62 L 80 72 A 8 8 0 0 1 72 80 L 28 80 A 8 8 0 0 1 20 72 Z"
          fill="url(#ig-gold)"
        />
        {/* Central pillar (I) */}
        <rect x="46" y="22" width="8" height="56" fill="#050505" />
        <rect x="47" y="24" width="6" height="52" fill="url(#ig-gold)" />
      </svg>
      {showText && (
        <div className="flex flex-col">
          <span className="text-[11px] uppercase tracking-[0.4em] text-text font-light">IKTAJ</span>
          <span className="text-[11px] uppercase tracking-[0.4em] text-text-2 font-light">GROUP</span>
        </div>
      )}
    </div>
  );
}

/** SB TRADEX wordmark with integrated upward trend in the X */
export function Wordmark({ className, byline = true }: { className?: string; byline?: boolean }) {
  return (
    <div className={cn("inline-flex flex-col", className)}>
      <div className="flex items-baseline gap-0.5">
        <span className="font-display text-2xl font-bold tracking-tight text-text">
          SB
        </span>
        <span className="font-display text-2xl font-bold tracking-tight gold-gradient-text ml-2">
          TRAD
        </span>
        <span className="relative inline-block font-display text-2xl font-bold tracking-tight gold-gradient-text">
          E
          <svg
            className="inline-block ml-0.5"
            width="18"
            height="20"
            viewBox="0 0 18 20"
            fill="none"
          >
            <defs>
              <linearGradient id="x-gold" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#8a7028" />
                <stop offset="100%" stopColor="#E0C26A" />
              </linearGradient>
            </defs>
            {/* X with upward trend */}
            <path d="M 2 18 L 8 10 L 2 2 L 5 2 L 9 7 L 13 2 L 16 2 L 10 10 L 16 18 L 13 18 L 9 13 L 5 18 Z" fill="url(#x-gold)" />
            {/* arrow tip */}
            <path d="M 13 1 L 17 1 L 17 5" stroke="#E0C26A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {byline && (
        <span className="text-[9px] uppercase tracking-[0.45em] text-text-2 mt-0.5 font-light">
          by IKTAJ GROUP
        </span>
      )}
    </div>
  );
}
