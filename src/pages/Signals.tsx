import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, SectionLabel } from "@/components/ui";
import { SignalCard } from "@/components/SignalCard";
import { SIGNALS } from "@/data/mock";
import type { Market, Direction, SignalStatus } from "@/data/mock";
import { Filter, TrendingUp, Target, BarChart3 } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Signals() {
  const [market, setMarket] = useState<Market | "all">("all");
  const [direction, setDirection] = useState<Direction | "all">("all");
  const [status, setStatus] = useState<SignalStatus | "all">("all");

  const filtered = useMemo(
    () =>
      SIGNALS.filter(
        (s) =>
          (market === "all" || s.market === market) &&
          (direction === "all" || s.direction === direction) &&
          (status === "all" || s.status === status)
      ),
    [market, direction, status]
  );

  const stats = useMemo(() => {
    const total = SIGNALS.length;
    const wins = SIGNALS.filter((s) => s.status.startsWith("Hit TP") || s.status === "Closed").length;
    const avgPnL = SIGNALS.reduce((a, s) => a + (s.pnl || 0), 0) / total;
    const avgRR = 2.84;
    return { total, wins, winRate: ((wins / total) * 100).toFixed(1), avgPnL, avgRR };
  }, []);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <SectionLabel>Signal Archive</SectionLabel>
        <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mt-3">
          Precision <span className="gold-gradient-text">signals.</span>
        </h1>
        <p className="text-text-2 mt-2">Every thesis. Every entry. Every outcome — transparent and searchable.</p>
      </motion.div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Signals", value: stats.total.toString(), icon: BarChart3, tone: "gold" as const },
          { label: "Win Rate", value: `${stats.winRate}%`, icon: TrendingUp, tone: "green" as const },
          { label: "Avg. R:R", value: stats.avgRR.toFixed(2), icon: Target, tone: "gold" as const },
          { label: "Avg. P&L", value: `+${stats.avgPnL.toFixed(2)}%`, icon: TrendingUp, tone: "green" as const },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4 flex items-center gap-3">
              <div className={cn(
                "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
                s.tone === "gold" ? "bg-gold/10 border border-gold/20 text-gold" : "bg-green/10 border border-green/20 text-green"
              )}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-xl font-bold">{s.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-text-2">{s.label}</div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-text-2 mr-2">
          <Filter className="h-4 w-4" /> Filters
        </div>
        <FilterChip label="All Markets" active={market === "all"} onClick={() => setMarket("all")} />
        {(["forex", "stocks", "crypto", "commodities"] as Market[]).map((m) => (
          <FilterChip key={m} label={m} active={market === m} onClick={() => setMarket(m)} />
        ))}
        <span className="h-5 w-px bg-border mx-1" />
        <FilterChip label="All" active={direction === "all"} onClick={() => setDirection("all")} />
        <FilterChip label="Buy" active={direction === "BUY"} onClick={() => setDirection("BUY")} />
        <FilterChip label="Sell" active={direction === "SELL"} onClick={() => setDirection("SELL")} />
        <span className="h-5 w-px bg-border mx-1" />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as SignalStatus | "all")}
          className="h-9 px-3 bg-surface border border-border rounded-md text-xs uppercase tracking-widest text-text focus:outline-none focus:border-gold/60"
        >
          <option value="all">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Hit TP1">Hit TP1</option>
          <option value="Hit TP2">Hit TP2</option>
          <option value="Hit TP3">Hit TP3</option>
          <option value="Hit SL">Hit SL</option>
          <option value="Closed">Closed</option>
        </select>
      </Card>

      {/* Signals grid */}
      {filtered.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-text-2">No signals match your filters.</div>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((s, i) => (
            <SignalCard key={s.id} signal={s} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-9 px-3 rounded-md text-xs uppercase tracking-widest border transition-all",
        active
          ? "bg-gold/10 border-gold/40 text-gold"
          : "bg-surface border-border text-text-2 hover:border-gold/20 hover:text-text"
      )}
    >
      {label}
    </button>
  );
}
