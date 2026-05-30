import { cn } from "@/utils/cn";
import { Badge } from "./ui";
import type { Signal } from "@/data/mock";
import { ArrowUpRight, ArrowDownRight, Clock, Target } from "lucide-react";
import { motion } from "framer-motion";

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function statusVariant(status: Signal["status"]): "green" | "red" | "gold" | "muted" | "violet" {
  if (status === "Active") return "gold";
  if (status === "Hit SL") return "red";
  if (status === "Closed") return "muted";
  return "green";
}

export function SignalCard({ signal, index = 0 }: { signal: Signal; index?: number }) {
  const isBuy = signal.direction === "BUY";
  const riskReward = (
    isBuy
      ? (signal.tp2 - signal.entry) / (signal.entry - signal.sl)
      : (signal.entry - signal.tp2) / (signal.sl - signal.entry)
  ).toFixed(2);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative rounded-xl border border-border bg-surface/60 backdrop-blur-sm overflow-hidden card-hover"
    >
      {/* Top status bar */}
      <div className={cn(
        "h-[2px] w-full",
        signal.direction === "BUY"
          ? "bg-gradient-to-r from-transparent via-green to-transparent"
          : "bg-gradient-to-r from-transparent via-red to-transparent"
      )} />

      <div className="p-5 lg:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "h-11 w-11 rounded-lg flex items-center justify-center border",
                isBuy ? "bg-green/10 border-green/30 text-green" : "bg-red/10 border-red/30 text-red"
              )}
            >
              {isBuy ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-lg text-text tracking-tight">{signal.symbol}</h3>
                <Badge variant={statusVariant(signal.status)}>{signal.status}</Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-2 mt-0.5">
                <span className="uppercase tracking-widest">{signal.market}</span>
                <span className="text-text-muted">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {timeAgo(signal.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className={cn("font-display text-2xl font-bold", isBuy ? "text-green" : "text-red")}>
              {signal.direction}
            </div>
            <div className="text-[10px] uppercase tracking-widest text-text-2 mt-0.5">
              Direction
            </div>
          </div>
        </div>

        {/* Price grid */}
        <div className="grid grid-cols-5 gap-2 mb-4">
          {[
            { label: "Entry", value: signal.entry, highlight: true },
            { label: "SL", value: signal.sl, tone: "red" as const },
            { label: "TP1", value: signal.tp1, tone: "green" as const },
            { label: "TP2", value: signal.tp2, tone: "green" as const },
            { label: "TP3", value: signal.tp3, tone: "green" as const },
          ].map((t) => (
            <div key={t.label} className="rounded-md bg-bg-2 border border-border px-2 py-2">
              <div className="text-[9px] uppercase tracking-widest text-text-muted mb-1">{t.label}</div>
              <div className={cn(
                "font-mono text-xs",
                t.highlight ? "text-gold" : t.tone === "red" ? "text-red" : "text-text"
              )}>
                {t.value.toLocaleString("en-US", { maximumFractionDigits: 4 })}
              </div>
            </div>
          ))}
        </div>

        {/* Confidence bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase tracking-widest text-text-2 inline-flex items-center gap-1">
              <Target className="h-3 w-3" /> Confidence
            </span>
            <span className="text-xs font-mono text-gold">{signal.confidence}%</span>
          </div>
          <div className="h-1 rounded-full bg-surface-active overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${signal.confidence}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 + index * 0.05 }}
              className="h-full rounded-full bg-gradient-to-r from-gold via-gold-bright to-gold"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="text-xs text-text-2 line-clamp-1 max-w-[60%]">{signal.notes}</div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-text-2">R:R</span>
            <span className="font-mono font-semibold text-gold">{riskReward}</span>
            {signal.pnl !== undefined && (
              <span className={cn("font-mono font-semibold", signal.pnl >= 0 ? "text-green" : "text-red")}>
                {signal.pnl >= 0 ? "+" : ""}{signal.pnl.toFixed(2)}%
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
