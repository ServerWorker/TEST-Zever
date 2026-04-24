import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/jewelryStore";

export const Route = createFileRoute("/admin/login")({
  component: AdminLoginPage,
  head: () => ({
    meta: [{ title: "Admin Login — Zevar" }],
  }),
});

function AdminLoginPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 600)); // tactile delay
    const ok = login(phone, password);
    if (ok) {
      navigate({ to: "/admin" });
    } else {
      setError("Incorrect credentials. Please check your phone number and password.");
      setPassword("");
    }
    setLoading(false);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-[var(--gold)]/10 blur-[160px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]/70">Owner Access</div>
          <h1 className="font-playfair mt-2 text-5xl text-foreground">Admin Portal</h1>
          <p className="mt-2 text-sm text-muted-foreground">Enter your phone number and password to manage the collection.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-gold rounded-3xl p-8 space-y-6"
        >
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter owner phone"
              required
              className="w-full rounded-xl border border-[var(--gold)]/20 bg-[var(--obsidian-2)] px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition focus:border-[var(--gold)]/60 focus:ring-1 focus:ring-[var(--gold)]/30"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-xl border border-[var(--gold)]/20 bg-[var(--obsidian-2)] px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition focus:border-[var(--gold)]/60 focus:ring-1 focus:ring-[var(--gold)]/30"
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xs text-red-400"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-gold py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--obsidian)] shadow-gold transition hover:shadow-gold-lg disabled:opacity-60"
          >
            {loading ? "Verifying…" : "Enter Dashboard"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground/50">
          Zevar by Sohail Jewellers — Owner Portal
        </p>
      </motion.div>
    </div>
  );
}
