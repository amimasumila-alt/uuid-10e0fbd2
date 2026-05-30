import { motion } from "framer-motion";
import { Monogram } from "@/components/Brand";
import { SectionLabel } from "@/components/ui";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Shield, Target, Gem } from "lucide-react";

export default function About() {
  const timeline = [
    { year: "2013", title: "The First Trade", desc: "Ikbal Malik places his first discretionary trade in FX. A decade of obsession begins." },
    { year: "2017", title: "The System", desc: "After 4 years of losses, study, and rebuilds, the Conviction Framework is codified." },
    { year: "2020", title: "IKTAJ GROUP", desc: "The parent entity is founded. Private advisory for a small circle of serious capital." },
    { year: "2023", title: "SB TRADEX", desc: "The platform launches. From private desk to invite-only community of global traders." },
    { year: "2025", title: "The Vault Opens", desc: "12,000+ active traders. 78%+ win rate. A new standard in trading education is set." },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.05] via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto px-6 relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Monogram size={64} className="justify-center mb-8" />
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">The Story</div>
            <h1 className="font-display text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              Engineered
              <span className="gold-gradient-text ml-3">wealth.</span>
            </h1>
            <p className="text-lg text-text-2 max-w-2xl mx-auto leading-relaxed">
              IKTAJ GROUP was founded on a single premise: capital deserves the same architectural rigor as any other discipline. SB TRADEX is that architecture — rendered as a platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 border-y border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Discipline over noise", desc: "We filter markets, not chase them. Every idea earns its place." },
              { icon: Target, title: "Precision over volume", desc: "One great thesis beats a hundred mediocre ones. Always." },
              { icon: Gem, title: "Architecture over speculation", desc: "Capital compounds only when protected. Everything we build honors that." },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-xl border border-border bg-surface/40 backdrop-blur-sm"
                >
                  <div className="h-12 w-12 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2">{m.title}</h3>
                  <p className="text-sm text-text-2 leading-relaxed">{m.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionLabel>Timeline</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mt-4">
              A decade of <span className="gold-gradient-text">conviction.</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
            <div className="space-y-12">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}
                >
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right" : "md:[direction:ltr]"}`}>
                    <div className="font-display text-3xl font-bold gold-gradient-text mb-2">{t.year}</div>
                    <h3 className="font-display text-xl font-bold mb-2">{t.title}</h3>
                    <p className="text-text-2 leading-relaxed">{t.desc}</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 h-3 w-3 rounded-full bg-gold ring-4 ring-bg" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Sparkles className="h-8 w-8 text-gold mx-auto mb-6" />
          <h2 className="font-display text-3xl lg:text-5xl font-bold tracking-tight mb-6">
            Ready to trade with <span className="gold-gradient-text">conviction?</span>
          </h2>
          <p className="text-text-2 mb-8 max-w-xl mx-auto">
            Join a community of traders who've stopped guessing and started building.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="inline-flex items-center justify-center h-14 px-8 bg-gold text-[#0A0A0A] rounded-md font-medium hover:brightness-110 transition-all gap-2">
              Request Access <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/" className="inline-flex items-center justify-center h-14 px-8 border border-gold/25 text-gold hover:bg-gold/5 rounded-md font-medium transition-all">
              Back Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
