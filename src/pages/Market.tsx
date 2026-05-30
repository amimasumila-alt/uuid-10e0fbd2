import { motion } from "framer-motion";
import { Card, Badge, SectionLabel } from "@/components/ui";
import { Candles, makeCandles } from "@/components/Candles";
import { Ticker } from "@/components/Visual";
import { TICKER, INDICES, FOREX_GRID, HEATMAP } from "@/data/mock";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Market() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <SectionLabel>Market Intelligence</SectionLabel>
        <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mt-3">
          Live <span className="gold-gradient-text">markets.</span>
        </h1>
        <p className="text-text-2 mt-2">Indices, forex, crypto, and sector heatmaps — streamed in real-time.</p>
      </motion.div>

      <Ticker items={TICKER} className="rounded-xl border border-border" />

      {/* Indices */}
      <section>
        <SectionLabel className="mb-4">Global Indices</SectionLabel>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {INDICES.map((i) => (
            <Card key={i.name} className="p-5 card-hover">
              <div className="text-xs uppercase tracking-widest text-text-2 mb-2">{i.name}</div>
              <div className="font-display text-2xl font-bold mb-1">
                {i.value.toLocaleString("en-US", { maximumFractionDigits: 2 })}
              </div>
              <div className={cn("inline-flex items-center gap-1 text-sm font-mono", i.change >= 0 ? "text-green" : "text-red")}>
                {i.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {i.change >= 0 ? "+" : ""}{i.change.toFixed(2)}%
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Chart + Forex grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-text-2 mb-1">XAU / USD</div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold">2,043.50</span>
                <Badge variant="green">+1.24%</Badge>
              </div>
            </div>
            <div className="flex gap-2 text-xs uppercase tracking-widest">
              {["1H", "4H", "D1", "W1"].map((t, idx) => (
                <button
                  key={t}
                  className={cn(
                    "px-3 py-1.5 rounded border transition-colors",
                    idx === 2 ? "bg-gold/10 border-gold/40 text-gold" : "border-border text-text-2 hover:border-gold/20"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-80">
            <Candles data={makeCandles(120, 2000, 77)} className="h-full w-full" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs uppercase tracking-widest text-text-2">Forex Grid</div>
            <Badge variant="gold">Live</Badge>
          </div>
          <div className="overflow-x-auto -mx-6">
            <table className="w-full min-w-[380px]">
              <thead>
                <tr className="text-[10px] uppercase tracking-widest text-text-muted border-b border-border">
                  <th className="text-left px-6 py-2 font-medium">Pair</th>
                  <th className="text-right px-2 py-2 font-medium">Bid</th>
                  <th className="text-right px-2 py-2 font-medium">Ask</th>
                  <th className="text-right px-6 py-2 font-medium">Chg</th>
                </tr>
              </thead>
              <tbody>
                {FOREX_GRID.map((f) => (
                  <tr key={f.pair} className="border-b border-border/50 hover:bg-surface-active transition-colors">
                    <td className="px-6 py-2.5 text-sm font-medium">{f.pair}</td>
                    <td className="px-2 py-2.5 text-xs font-mono text-text-2">{f.bid.toFixed(4)}</td>
                    <td className="px-2 py-2.5 text-xs font-mono text-text-2">{f.ask.toFixed(4)}</td>
                    <td className={cn("px-6 py-2.5 text-xs font-mono text-right", f.change >= 0 ? "text-green" : "text-red")}>
                      {f.change >= 0 ? "+" : ""}{f.change.toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Heatmap */}
      <section>
        <SectionLabel className="mb-4">Sector Heatmap · Market Mood</SectionLabel>
        <Card className="p-6">
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {HEATMAP.map((h) => {
              const intensity = Math.min(Math.abs(h.change) / 3, 1);
              return (
                <div
                  key={h.sector}
                  className={cn(
                    "relative rounded-lg p-4 border overflow-hidden",
                    h.change >= 0 ? "border-green/30" : "border-red/30"
                  )}
                  style={{
                    backgroundColor:
                      h.change >= 0
                        ? `rgba(0, 255, 159, ${0.08 + intensity * 0.2})`
                        : `rgba(255, 10, 62, ${0.08 + intensity * 0.2})`,
                  }}
                >
                  <div className="text-xs font-medium mb-1">{h.sector}</div>
                  <div className={cn("font-display text-lg font-bold", h.change >= 0 ? "text-green" : "text-red")}>
                    {h.change >= 0 ? "+" : ""}{h.change.toFixed(2)}%
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Fear & Greed gauge */}
      <section>
        <SectionLabel className="mb-4">Market Sentiment</SectionLabel>
        <div className="grid md:grid-cols-3 gap-4">
          <GaugeCard label="Fear & Greed" value={72} tone="green" note="Greed" />
          <GaugeCard label="Volatility (VIX)" value={14.8} tone="gold" note="Low" />
          <GaugeCard label="Risk Appetite" value={68} tone="green" note="Elevated" />
        </div>
      </section>
    </div>
  );
}

function GaugeCard({ label, value, tone, note }: { label: string; value: number; tone: "green" | "red" | "gold"; note: string }) {
  const pct = Math.min(value, 100);
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="text-xs uppercase tracking-widest text-text-2">{label}</div>
        <Badge variant={tone}>{note}</Badge>
      </div>
      <div className="font-display text-4xl font-bold mb-3">{value}</div>
      <div className="h-1.5 rounded-full bg-surface-active overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full",
            tone === "green" && "bg-gradient-to-r from-green/50 to-green",
            tone === "red" && "bg-gradient-to-r from-red/50 to-red",
            tone === "gold" && "bg-gradient-to-r from-gold/50 to-gold"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </Card>
  );
}
