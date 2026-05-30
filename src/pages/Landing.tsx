import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Monogram, Wordmark } from "@/components/Brand";
import { Particles } from "@/components/Particles";
import { CursorFX } from "@/components/Visual";
import { Ticker } from "@/components/Visual";
import { Button, Card, Badge, SectionLabel } from "@/components/ui";
import { Candles, makeCandles } from "@/components/Candles";
import { TICKER, SIGNALS, TESTIMONIALS, PLANS, FAQ } from "@/data/mock";
import {
  ArrowRight,
  TrendingUp,
  Target,
  Gem,
  Quote,
  Sparkles,
  Check,
  Globe,
  Award,
  Mail,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

function useCountUp(target: number, duration = 1800, trigger = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;
    let raf = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, trigger]);
  return val;
}

export default function Landing() {
  const [faqOpen, setFaqOpen] = useState<string | null>(null);
  const traders = useCountUp(12847);
  const winRate = useCountUp(78.4);
  const signals = useCountUp(2419);

  return (
    <div className="relative">
      <CursorFX />

      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-40 bg-bg/60 backdrop-blur-xl border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <Monogram size={28} />
            <span className="font-display text-sm font-bold tracking-tight hidden sm:block">SB TRADEX</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-8 text-sm text-text-2">
            <a href="#what" className="hover:text-gold transition-colors">Platform</a>
            <a href="#architect" className="hover:text-gold transition-colors">The Architect</a>
            <a href="#market" className="hover:text-gold transition-colors">Market</a>
            <a href="#plans" className="hover:text-gold transition-colors">Plans</a>
            <a href="#faq" className="hover:text-gold transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-text-2 hover:text-gold transition-colors hidden sm:block">
              Sign in
            </Link>
            <Link to="/signup">
              <Button size="sm" variant="outline">Request Access</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        <Particles count={50} />
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-gold/[0.06] via-transparent to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center mb-8"
          >
            <Monogram size={72} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <span className="text-xs uppercase tracking-widest text-gold font-medium">Live Signals · Q1 2025</span>
            </div>

            <h1 className="font-display font-bold tracking-tight text-5xl sm:text-6xl lg:text-8xl leading-[0.95] text-text mb-6">
              Where <span className="gold-gradient-text">Capital</span>
              <br />
              Meets <span className="italic font-light text-text">Conviction</span>
            </h1>

            <p className="text-lg lg:text-xl text-text-2 max-w-2xl mx-auto mb-10 leading-relaxed">
              Precision signals, institutional analysis, and wealth architecture — engineered by
              <span className="text-gold mx-1.5">Ikbal Malik</span>
              and the IKTAJ GROUP research desk.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" icon={<ArrowRight className="h-4 w-4" />}>Enter The Platform</Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="ghost">I have an invite</Button>
              </Link>
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-text-muted">
              Applications reviewed within 24 hours
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-text-muted">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
            />
          </div>
        </div>
      </section>

      {/* AUTHORITY STRIP */}
      <section className="relative border-y border-border bg-surface/30">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <AuthorityStat value={traders.toLocaleString("en-US", { maximumFractionDigits: 0 })} suffix="+" label="Active traders" />
            <AuthorityStat value={winRate.toFixed(1)} suffix="%" label="Signal win rate" />
            <AuthorityStat value={signals.toLocaleString("en-US", { maximumFractionDigits: 0 })} suffix="" label="Signals delivered" />
            <AuthorityStat value="14" suffix="" label="Markets covered" />
          </div>
        </div>
      </section>

      <Ticker items={TICKER} className="border-b-0" />

      {/* WHAT IS SB TRADEX */}
      <section id="what" className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionLabel>The Platform</SectionLabel>
            <h2 className="font-display text-4xl lg:text-6xl font-bold tracking-tight mt-4 mb-4">
              Three pillars.
              <span className="gold-gradient-text ml-3">One edge.</span>
            </h2>
            <p className="text-text-2 max-w-2xl mx-auto">
              Every element of SB TRADEX is engineered to compound your understanding of capital — not just your portfolio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: "Market Intelligence",
                desc: "Regime-aware macro briefings, cross-asset correlation maps, and liquidity overlays. See what moves before it moves.",
              },
              {
                icon: Target,
                title: "Precision Signals",
                desc: "Hand-curated trade ideas across forex, equities, crypto, and commodities. Entry, SL, three targets, conviction score, thesis.",
              },
              {
                icon: Gem,
                title: "Wealth Architecture",
                desc: "Capital frameworks used by family offices. Allocation, risk parity, drawdown engineering — built to survive black swans.",
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group"
                >
                  <Card className="p-8 h-full card-hover">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="h-12 w-12 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-6">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold mb-3">{card.title}</h3>
                    <p className="text-text-2 text-sm leading-relaxed">{card.desc}</p>
                    <div className="mt-6 text-xs uppercase tracking-widest text-gold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                      Explore <ArrowRight className="h-3 w-3" />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THE ARCHITECT */}
      <section id="architect" className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.03] via-transparent to-violet/[0.03]" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <div className="relative aspect-[3/4] max-w-sm mx-auto">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/20 via-transparent to-violet/10 blur-2xl" />
                <div className="relative h-full rounded-2xl border border-gold/20 bg-surface/60 backdrop-blur-sm overflow-hidden">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="font-display text-[120px] font-bold gold-gradient-text leading-none">IM</div>
                      <div className="mt-4 text-xs uppercase tracking-[0.4em] text-text-2">Founder</div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg via-bg/80 to-transparent">
                    <div className="font-display font-bold text-lg">Ikbal Malik</div>
                    <div className="text-xs uppercase tracking-widest text-gold mt-1">Architect · IKTAJ GROUP</div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 glass px-3 py-2 rounded-lg flex items-center gap-2">
                  <Award className="h-4 w-4 text-gold" />
                  <span className="text-xs font-mono text-gold">12+ years</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <SectionLabel>The Architect</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mt-4 mb-6">
                Built by a trader
                <br />
                <span className="gold-gradient-text">who refused to lose.</span>
              </h2>
              <p className="text-text-2 leading-relaxed mb-4">
                After a decade in discretionary markets, Ikbal Malik founded IKTAJ GROUP with a single conviction: retail traders don't lose because of bad setups — they lose because of bad architecture.
              </p>
              <p className="text-text-2 leading-relaxed mb-8">
                SB TRADEX is the answer: a platform that pairs the conviction of institutional research with the discipline of a rules-based framework. Every signal, every briefing, every module is pressure-tested against one question:
                <span className="text-gold ml-1.5 italic">does this compound capital over decades?</span>
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <ArchitectStat label="Years in markets" value="12+" />
                <ArchitectStat label="Capital advised" value="$40M+" />
                <ArchitectStat label="Countries" value="38" />
              </div>

              <Link to="/about">
                <Button variant="outline" icon={<ArrowRight className="h-4 w-4" />}>Read the full story</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LIVE MARKET PULSE */}
      <section id="market" className="relative py-24 lg:py-32 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>Live Pulse</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mt-4">
                Markets don't sleep.
                <span className="gold-gradient-text"> Neither do we.</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-text-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
              </span>
              Live · Session: London
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-text-2 mb-1">BTC / USD</div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl font-bold">67,420.00</span>
                    <span className="text-green font-mono text-sm">+2.81%</span>
                  </div>
                </div>
                <Badge variant="gold">D1</Badge>
              </div>
              <div className="h-64">
                <Candles data={makeCandles(80, 60000, 42)} className="h-full w-full" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs uppercase tracking-widest text-text-2">Today's Signals</div>
                <Link to="/signals" className="text-xs text-gold hover:underline inline-flex items-center gap-1">
                  View all <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {SIGNALS.slice(0, 4).map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-bg-2 border border-border">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-8 w-8 rounded flex items-center justify-center",
                        s.direction === "BUY" ? "bg-green/10 text-green" : "bg-red/10 text-red"
                      )}>
                        {s.direction === "BUY" ? <TrendingUp className="h-4 w-4" /> : <TrendingUp className="h-4 w-4 rotate-180" />}
                      </div>
                      <div>
                        <div className="font-display font-bold text-sm">{s.symbol}</div>
                        <div className="text-[10px] uppercase tracking-widest text-text-2">{s.market}</div>
                      </div>
                    </div>
                    <Badge variant={s.status === "Active" ? "gold" : s.status.startsWith("Hit TP") ? "green" : s.status === "Hit SL" ? "red" : "muted"}>
                      {s.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionLabel>Conviction</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mt-4">
              Traders who
              <span className="gold-gradient-text ml-3">stopped guessing.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 h-full card-hover relative">
                  <Quote className="absolute top-6 right-6 h-8 w-8 text-gold/20" />
                  <p className="text-text leading-relaxed mb-6 relative z-10">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3 pt-6 border-t border-border">
                    <div className="h-10 w-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold font-display font-bold text-sm">
                      {t.persona.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{t.persona}</div>
                      <div className="text-xs text-text-2">{t.location}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="relative py-24 lg:py-32 border-y border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center mb-16">
            <SectionLabel>Membership</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mt-4">
              Choose your
              <span className="gold-gradient-text ml-3">ascent.</span>
            </h2>
            <p className="text-text-2 max-w-2xl mx-auto mt-4">
              Three tiers. One philosophy. No gimmicks, no fake urgency — just a clear path from observer to architect.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-4 max-w-6xl mx-auto">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "relative",
                  plan.highlight && "md:-mt-4 md:mb-4"
                )}
              >
                {plan.highlight && (
                  <>
                    <div className="absolute -inset-0.5 bg-gradient-to-b from-gold via-gold/40 to-transparent rounded-xl blur-lg opacity-40" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                      <Badge variant="gold" className="px-4 py-1.5 flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3" />
                        Most Chosen
                      </Badge>
                    </div>
                  </>
                )}
                <Card className={cn(
                  "p-8 h-full relative",
                  plan.highlight ? "border-gold/40 bg-surface" : "card-hover"
                )}>
                  <div className="text-xs uppercase tracking-widest text-gold mb-2">{plan.tier}</div>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="font-display text-4xl font-bold">${plan.price}</span>
                    <span className="text-text-2 text-sm">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-text-2">
                        <Check className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/signup" className="block">
                    <Button variant={plan.highlight ? "gold" : "outline"} className="w-full">
                      {plan.cta}
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionLabel>Answers</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mt-4">
              What serious traders
              <span className="gold-gradient-text ml-3">ask us.</span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ.map((item) => (
              <div key={item.id} className="border border-border rounded-lg bg-surface/40 overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === item.id ? null : item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-surface-active transition-colors"
                  aria-expanded={faqOpen === item.id}
                >
                  <span className="font-medium pr-4">{item.question}</span>
                  <motion.div animate={{ rotate: faqOpen === item.id ? 45 : 0 }} className="text-gold flex-shrink-0">
                    <span className="block text-2xl leading-none">+</span>
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: faqOpen === item.id ? "auto" : 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-text-2 leading-relaxed">{item.answer}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.04] to-transparent" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Monogram size={56} className="justify-center mb-8" />
            <h2 className="font-display text-4xl lg:text-6xl font-bold tracking-tight mb-6">
              The next chapter of
              <span className="gold-gradient-text"> your capital </span>
              begins with one decision.
            </h2>
            <p className="text-text-2 max-w-2xl mx-auto mb-10 text-lg">
              SB TRADEX is selective by design. If you're ready to trade with conviction — not hope — apply today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" icon={<ArrowRight className="h-4 w-4" />}>Begin Your Ascent</Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">Sign In</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-surface/30 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <Wordmark />
              <p className="text-sm text-text-2 mt-4 leading-relaxed">
                Elite trading intelligence and wealth architecture by IKTAJ GROUP.
              </p>
              <div className="flex gap-2 mt-6">
                {[Send, Mail, Globe, Award].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="h-9 w-9 rounded-lg border border-border hover:border-gold/40 hover:bg-gold/5 flex items-center justify-center text-text-2 hover:text-gold transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <FooterCol title="Platform" links={["Signals", "Market", "Academy", "Analyses"]} />
            <FooterCol title="Company" links={["About", "The Architect", "Press", "Careers"]} />
            <FooterCol title="Legal" links={["Terms", "Privacy", "Risk Disclosure", "Contact"]} />
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-text-2">© 2025 IKTAJ GROUP. All rights reserved.</div>
            <div className="text-xs text-text-muted max-w-2xl text-center md:text-right leading-relaxed">
              Markets involve risk. Past performance does not guarantee future results. SB TRADEX is an education and research platform — not financial advice.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AuthorityStat({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-3xl lg:text-4xl font-bold gold-gradient-text">
        {value}{suffix}
      </div>
      <div className="text-xs uppercase tracking-widest text-text-2 mt-2">{label}</div>
    </div>
  );
}

function ArchitectStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-lg bg-surface/60 border border-border">
      <div className="font-display text-2xl font-bold gold-gradient-text">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-text-2 mt-1">{label}</div>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-gold mb-4">{title}</div>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-sm text-text-2 hover:text-gold transition-colors">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
