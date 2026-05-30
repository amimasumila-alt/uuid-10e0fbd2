import { motion } from "framer-motion";
import { Card, Badge, SectionLabel, Button, Input } from "@/components/ui";
import { Mail, Bell, Shield, CreditCard, Sparkles, Camera } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <SectionLabel>Account</SectionLabel>
        <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mt-3">
          Your <span className="gold-gradient-text">vault.</span>
        </h1>
        <p className="text-text-2 mt-2">Manage your profile, plan, and notification preferences.</p>
      </motion.div>

      {/* Profile */}
      <Card className="p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs uppercase tracking-widest text-text-2">Profile</div>
          <Badge variant="gold"><Sparkles className="h-3 w-3" /> Architect</Badge>
        </div>
        <div className="flex items-start gap-6 mb-6">
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-gold/15 border-2 border-gold/30 flex items-center justify-center text-gold font-display font-bold text-2xl">
              IM
            </div>
            <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-gold text-bg flex items-center justify-center hover:brightness-110 transition-all">
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex-1">
            <div className="font-display font-bold text-lg">Ikbal Malik</div>
            <div className="text-xs uppercase tracking-widest text-gold mt-1">Founder · IKTAJ GROUP</div>
            <div className="text-xs text-text-2 mt-2">Member since February 2024</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Input label="Full Name" defaultValue="Ikbal Malik" />
          <Input label="Email" type="email" defaultValue="ikbal@iktaj.group" />
          <Input label="Timezone" defaultValue="GMT+4 (Dubai)" />
          <Input label="Preferred Currency" defaultValue="USD" />
        </div>
      </Card>

      {/* Plan */}
      <Card className="p-6 lg:p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="text-xs uppercase tracking-widest text-text-2">Current Plan</div>
            <Badge variant="gold">Active</Badge>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div>
              <div className="font-display text-4xl font-bold gold-gradient-text mb-2">Architect</div>
              <div className="text-text-2 text-sm">$949 / month</div>
              <div className="text-xs text-text-muted mt-1">Renews March 15, 2025</div>
            </div>
            <div className="md:col-span-2 flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="flex-1">Manage Subscription</Button>
              <Button variant="muted" className="flex-1">View Invoices</Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6 lg:p-8">
        <div className="text-xs uppercase tracking-widest text-text-2 mb-6">Notifications</div>
        <div className="space-y-4">
          {[
            { icon: Bell, label: "New signals", desc: "Get notified when a new signal is published." },
            { icon: Mail, label: "Weekly digest", desc: "A curated briefing every Monday at 8 AM." },
            { icon: CreditCard, label: "Billing alerts", desc: "Invoice, renewal, and payment notifications." },
            { icon: Shield, label: "Security alerts", desc: "Login attempts, device changes, 2FA events." },
          ].map((n) => {
            const Icon = n.icon;
            return (
              <label key={n.label} className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-surface-active border border-border flex items-center justify-center text-text-2 group-hover:text-gold group-hover:border-gold/30 transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{n.label}</div>
                    <div className="text-xs text-text-2">{n.desc}</div>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="h-5 w-5 accent-gold" />
              </label>
            );
          })}
        </div>
      </Card>

      {/* Security */}
      <Card className="p-6 lg:p-8">
        <div className="text-xs uppercase tracking-widest text-text-2 mb-6">Security</div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div>
              <div className="text-sm font-medium">Two-factor authentication</div>
              <div className="text-xs text-text-2">Protect your vault with an authenticator app.</div>
            </div>
            <Badge variant="green">Enabled</Badge>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div>
              <div className="text-sm font-medium">Password</div>
              <div className="text-xs text-text-2">Last changed 42 days ago.</div>
            </div>
            <Button variant="outline" size="sm">Change</Button>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <div className="text-sm font-medium">Active sessions</div>
              <div className="text-xs text-text-2">2 devices currently signed in.</div>
            </div>
            <Button variant="muted" size="sm">Manage</Button>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between pt-4">
        <Button variant="ghost">Sign Out</Button>
        <Button onClick={save} icon={saved ? <Shield className="h-4 w-4" /> : undefined}>
          {saved ? "Saved" : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
