import { motion } from "framer-motion";
import { Card, Badge, SectionLabel, Button } from "@/components/ui";
import { MODULES } from "@/data/mock";
import { BookOpen, Lock, Play, Clock, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Academy() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <SectionLabel>The Architect's Library</SectionLabel>
        <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mt-3">
          Wealth <span className="gold-gradient-text">architecture.</span>
        </h1>
        <p className="text-text-2 mt-2 max-w-2xl">
          A structured curriculum engineered to rewire how you think about risk, conviction, and compounding capital over decades.
        </p>
      </motion.div>

      {/* Featured module */}
      <Card className="p-8 lg:p-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3">
            <Badge variant="gold" className="mb-4">
              <Sparkles className="h-3 w-3" /> Continue Learning
            </Badge>
            <h2 className="font-display text-3xl font-bold mb-3">Precision Entry Architecture</h2>
            <p className="text-text-2 mb-6 leading-relaxed">
              The exact playbook used to identify institutional entries. Liquidity concepts, order flow, and timing at the sub-session level.
            </p>
            <div className="flex items-center gap-6 text-sm text-text-2 mb-6">
              <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4" /> 12 lessons</span>
              <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" /> 5h 45m</span>
              <span className="text-gold font-medium">62% complete</span>
            </div>
            <div className="mb-6">
              <div className="h-1.5 rounded-full bg-surface-active overflow-hidden">
                <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-gold via-gold-bright to-gold" />
              </div>
            </div>
            <Button icon={<Play className="h-4 w-4" />}>Resume Lesson 8</Button>
          </div>
          <div className="lg:col-span-2 aspect-video rounded-xl bg-surface-active border border-border overflow-hidden relative flex items-center justify-center">
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="relative h-20 w-20 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <Play className="h-8 w-8 text-gold ml-1" fill="currentColor" />
            </div>
          </div>
        </div>
      </Card>

      {/* Modules */}
      <SectionLabel className="mt-12">All Modules</SectionLabel>
      <div className="grid md:grid-cols-2 gap-4">
        {MODULES.map((m, i) => {
          const locked = m.isPremium && (m.progress || 0) === 0;
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className={cn("p-6 card-hover h-full relative overflow-hidden", locked && "opacity-80")}>
                {m.isPremium && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="gold">Premium</Badge>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "h-12 w-12 rounded-lg flex items-center justify-center flex-shrink-0 border",
                    locked ? "bg-surface-active border-border text-text-muted" : "bg-gold/10 border-gold/20 text-gold"
                  )}>
                    {locked ? <Lock className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs uppercase tracking-widest text-text-2 mb-1">Module {String(i + 1).padStart(2, "0")}</div>
                    <h3 className="font-display font-bold text-lg leading-snug mb-2">{m.title}</h3>
                    <p className="text-sm text-text-2 leading-relaxed mb-4 line-clamp-2">{m.description}</p>
                    <div className="flex items-center gap-4 text-xs text-text-2 mb-4">
                      <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3 w-3" /> {m.lessons} lessons</span>
                      <span className="inline-flex items-center gap-1.5"><Clock className="h-3 w-3" /> {m.duration}</span>
                    </div>
                    {m.progress !== undefined && m.progress > 0 && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-text-2 mb-1.5">
                          <span>Progress</span>
                          <span className="text-gold">{m.progress}%</span>
                        </div>
                        <div className="h-1 rounded-full bg-surface-active overflow-hidden">
                          <div className="h-full rounded-full bg-gold" style={{ width: `${m.progress}%` }} />
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      {m.progress === 100 ? (
                        <span className="text-xs text-green inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> Completed
                        </span>
                      ) : (
                        <Button variant={locked ? "muted" : "outline"} size="sm" icon={<ChevronRight className="h-3 w-3" />}>
                          {locked ? "Unlock" : m.progress ? "Continue" : "Start"}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
