import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { Monogram, Wordmark } from "@/components/Brand";
import { Particles } from "@/components/Particles";
import { Button, Input } from "@/components/ui";
import { ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 900);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden">
      <Particles count={30} />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.05] via-transparent to-violet/[0.05]" />

      <Link to="/" className="absolute top-6 left-6 z-10">
        <Wordmark />
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md z-10"
      >
        <div className="absolute -inset-px bg-gradient-to-b from-gold/30 via-transparent to-transparent rounded-2xl blur opacity-40" />
        <div className="relative glass-strong rounded-2xl p-8 lg:p-10">
          <div className="flex justify-center mb-6">
            <div className="relative pulse-ring">
              <Monogram size={56} />
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Secure Access</div>
            <h1 className="font-display text-3xl font-bold tracking-tight mb-2">Enter The Vault</h1>
            <p className="text-text-2 text-sm">Access your trading intelligence dashboard.</p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-2 pointer-events-none" />
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-11"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-2 pointer-events-none" />
              <Input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-11 pr-11"
                required
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-2 hover:text-gold transition-colors"
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-gold" />
                <span className="text-text-2">Keep me signed in</span>
              </label>
              <a href="#" className="text-gold hover:underline">Forgot your key?</a>
            </div>

            <Button type="submit" size="lg" loading={loading} className="w-full" icon={!loading ? <ArrowRight className="h-4 w-4" /> : undefined}>
              Enter The Vault
            </Button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-[#0A0A12] px-3 text-xs uppercase tracking-widest text-text-muted">or</span>
              </div>
            </div>

            <Button type="button" variant="muted" className="w-full">
              Continue with Google
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-text-2">
            No account yet?{" "}
            <Link to="/signup" className="text-gold hover:underline font-medium">
              Request access
            </Link>
          </div>
        </div>

        <p className="text-center text-[10px] uppercase tracking-widest text-text-muted mt-6">
          Protected by institutional-grade security
        </p>
      </motion.div>
    </div>
  );
}
