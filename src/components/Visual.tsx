import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { TickerItem } from "@/data/mock";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/utils/cn";

export function Ticker({ items, className }: { items: TickerItem[]; className?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className={cn("overflow-hidden border-y border-border bg-surface/40", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={cn("flex gap-10 whitespace-nowrap py-3 px-6", !paused && "animate-marquee")}>
        {[...items, ...items].map((it, i) => (
          <div key={`${it.symbol}-${i}`} className="flex items-center gap-3 text-sm">
            <span className="font-medium text-text">{it.symbol}</span>
            <span className="font-mono text-text-2">{formatPrice(it.price)}</span>
            <span className={cn("inline-flex items-center gap-1 font-mono text-xs", it.change >= 0 ? "text-green" : "text-red")}>
              {it.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {it.change >= 0 ? "+" : ""}
              {it.change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatPrice(p: number) {
  if (p >= 1000) return p.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return p.toFixed(p < 10 ? 4 : 2);
}

export function CursorFX() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouch) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.body.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full border border-gold/40 pointer-events-none z-[9999] hidden md:block"
      style={{ mixBlendMode: "screen" }}
      animate={{ x: pos.x - 12, y: pos.y - 12 }}
      transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.3 }}
    >
      <div className="absolute inset-[10px] rounded-full bg-gold" />
    </motion.div>
  );
}
