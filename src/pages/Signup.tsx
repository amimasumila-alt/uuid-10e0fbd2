import { Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { Wordmark } from "@/components/Brand";
import { Particles } from "@/components/Particles";
import { Button, Input } from "@/components/ui";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden">
      <Particles count={25} />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-violet/[0.05] via-transparent to-gold/[0.05]" />

      <Link to="/" className="absolute top-6 left-6 z-10">
        <Wordmark />
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-lg z-10"
      >
        <div className="absolute -inset-px bg-gradient-to-b from-gold/20 via-transparent to-violet/20 rounded-2xl blur opacity-50" />
        <div className="relative glass-strong rounded-2xl p-8 lg:p-10">
          {!submitted ? (
            <>
              <div className="text-center mb-8">
                <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Invite Only</div>
                <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mb-2">
                  Begin Your <span className="gold-gradient-text">Ascent</span>
                </h1>
                <p className="text-text-2 text-sm">
                  Applications are reviewed within 24 hours. SB TRADEX is selective by design.
                </p>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="First name" required />
                  <Input placeholder="Last name" required />
                </div>
                <Input type="email" placeholder="Email address" required />
                <Input type="tel" placeholder="Phone (optional)" />

                <div>
                  <label className="block text-xs uppercase tracking-widest text-text-2 font-medium mb-2">
                    Current trading experience
                  </label>
                  <select
                    required
                    className="w-full h-12 px-4 bg-surface border border-border rounded-md text-text focus:outline-none focus:border-gold/60"
                  >
                    <option value="">Select your level</option>
                    <option>Beginner (&lt; 1 year)</option>
                    <option>Intermediate (1–3 years)</option>
                    <option>Advanced (3–7 years)</option>
                    <option>Professional (7+ years)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-text-2 font-medium mb-2">
                    How did you hear about us?
                  </label>
                  <select className="w-full h-12 px-4 bg-surface border border-border rounded-md text-text focus:outline-none focus:border-gold/60">
                    <option value="">Select</option>
                    <option>Referral</option>
                    <option>Twitter / X</option>
                    <option>YouTube</option>
                    <option>Instagram</option>
                    <option>Other</option>
                  </select>
                </div>

                <label className="flex items-start gap-3 text-xs text-text-2 cursor-pointer">
                  <input type="checkbox" required className="accent-gold mt-0.5" />
                  <span>
                    I agree to the{" "}
                    <a href="#" className="text-gold hover:underline">Terms of Service</a> and{" "}
                    <a href="#" className="text-gold hover:underline">Privacy Policy</a>, and understand that markets involve risk.
                  </span>
                </label>

                <Button type="submit" size="lg" loading={loading} className="w-full" icon={!loading ? <ArrowRight className="h-4 w-4" /> : undefined}>
                  Request Access
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-text-2">
                Already have an invite?{" "}
                <Link to="/login" className="text-gold hover:underline font-medium">
                  Sign in
                </Link>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center"
            >
              <div className="h-16 w-16 mx-auto rounded-full bg-green/10 border border-green/30 flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-green" />
              </div>
              <h2 className="font-display text-2xl font-bold mb-3">Application Received</h2>
              <p className="text-text-2 mb-6 max-w-sm mx-auto">
                Our team reviews every application personally. Expect a response within 24 hours at your email.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold/10 border border-gold/20 text-gold text-xs uppercase tracking-widest">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                Review Queue Position: #47
              </div>
              <div className="mt-8">
                <Link to="/">
                  <Button variant="outline">Return Home</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
