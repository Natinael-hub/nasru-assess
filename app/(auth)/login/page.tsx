"use client";

import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) return setMsg(error.message);

    window.location.href = "/dashboard";
  }

  return (
    <>
      <h1 className="text-lg font-semibold">Sign in</h1>
      <p className="mt-1 text-sm nasru-muted">Access your assessments and reports.</p>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div>
          <label className="text-sm">Email</label>
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-2 text-white"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div>
          <label className="text-sm">Password</label>
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-2 text-white"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>

        {msg && <p className="text-sm text-red-400">{msg}</p>}

        <button disabled={loading} className="w-full nasru-btn px-4 py-2 neon-glow">
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <div className="flex justify-between text-sm">
          <Link className="nasru-muted hover:text-white" href="/forgot">
            Forgot password?
          </Link>
          <Link className="nasru-muted hover:text-white" href="/register">
            Create account
          </Link>
        </div>
      </form>
    </>
  );
}
