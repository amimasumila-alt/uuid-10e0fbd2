import { Card, Badge, SectionLabel, Button } from "@/components/ui";
import { SignalCard } from "@/components/SignalCard";
import { Candles, makeCandles } from "@/components/Candles";
import { Ticker } from "@/components/Visual";
import { SIGNALS, TICKER, ANALYSES, INDICES } from "@/data/mock";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  ArrowUpRight,
  Zap,
  Activity,
  Award,
  Wallet,
} from "lucide-react";
import { cn } from "@/utils/cn";

export default function Dashboard() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const stats = [
    { label: "Portfolio Value", value: "$42,184", delta: 3.42, icon: Wallet, tone: "gold" as const },
    { label: "Open Signals", value: "7", delta: 12.5, icon: Activity, tone: "green" as const },
    { label: "Win Rate (30d)", value: "78.4%", delta: 2.1, icon: Target, tone: "green" as const },
    { label: "Avg. R:R", value: "2.84", delta: 0.4, icon: Award, tone: "gold" as const },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
      >
        <div>
          <div className="text-xs uppercase tracking-widest text-text-2 mb-2">
            {greeting}, Ikbal
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">
            The Vault is <span className="gold-gradient-text">open.</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-text-2">
          <span className="h-2 w-2 rounded-full bg-green animate-pulse" />
          Session Active · London Open
        </div>
      </motion.div>

      {/* Ticker */}
      <Ticker items={TICKER} className="rounded-xl border border-border" />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-5 card-hover">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn(
                    "h-9 w-9 rounded-lg flex items-center justify-center",
                    s.tone === "gold" ? "bg-gold/10 border border-gold/20 text-gold" : "bg-green/10 border border-green/20 text-green"
                  )}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={cn("text-xs font-mono", s.delta >= 0 ? "text-green" : "text-red")}>
                    {s.delta >= 0 ? "+" : ""}{s.delta}%
                  </span>
                </div>
                <div className="font-display text-2xl font-bold mb-1">{s.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-text-2">{s.label}</div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Signals */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <SectionLabel>Today's Precision Signals</SectionLabel>
            <Link to="/signals" className="text-xs text-gold hover:underline inline-flex items-center gap-1">
              All signals <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {SIGNALS.slice(0, 4).map((s, i) => (
              <SignalCard key={s.id} signal={s} index={i} />
            ))}
          </div>
        </div>

        {/* Market chart + Indices */}
        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-text-2 mb-1">BTC / USD</div>
                <div className="font-display text-2xl font-bold">67,420.00</div>
              </div>
              <Badge variant="green">+2.81%</Badge>
            </div>
            <div className="h-48">
              <Candles data={makeCandles(60, 60000, 123)} className="h-full w-full" />
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-xs uppercase tracking-widest text-text-2 mb-4">Global Indices</div>
            <div className="space-y-2">
              {INDICES.map((i) => (
                <div key={i.name} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm">{i.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-text-2">
                      {i.value.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                    </span>
                    <span className={cn("text-xs font-mono inline-flex items-center gap-0.5", i.change >= 0 ? "text-green" : "text-red")}>
                      {i.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {i.change >= 0 ? "+" : ""}{i.change.toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Analyses + Quick actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SectionLabel className="mb-4">Latest Analysis</SectionLabel>
          <div className="grid md:grid-cols-2 gap-4">
            {ANALYSES.slice(0, 2).map((a) => (
              <Card key={a.id} className="p-5 card-hover">
                <Badge variant="gold" className="mb-3">{a.market}</Badge>
                <h3 className="font-display font-bold text-lg leading-snug mb-2">{a.title}</h3>
                <p className="text-sm text-text-2 leading-relaxed mb-4">{a.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-text-muted pt-3 border-t border-border">
                  <span>{a.author}</span>
                  <span>{a.readTime}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-6">
          <SectionLabel className="mb-5">Quick Actions</SectionLabel>
          <div className="space-y-3">
            <Link to="/signals">
              <Button variant="outline" className="w-full justify-start" icon={<Zap className="h-4 w-4" />}>
                New Signal
              </Button>
            </Link>
            <Link to="/market">
              <Button variant="muted" className="w-full justify-start" icon={<BarChart3 className="h-4 w-4" />}>
                Market Overview
              </Button>
            </Link>
            <Link to="/academy">
              <Button variant="muted" className="w-full justify-start" icon={<TrendingUp className="h-4 w-4" />}>
                Resume Academy
              </Button>
            </Link>
          </div>
          <div className="mt-6 p-4 rounded-lg bg-gold/5 border border-gold/20">
            <div className="text-xs uppercase tracking-widest text-gold mb-1">Tier</div>
            <div className="font-display text-lg font-bold">Architect</div>
            <div className="text-xs text-text-2 mt-1">Full platform access</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
