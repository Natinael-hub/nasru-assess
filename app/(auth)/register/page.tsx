"use client";

import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function RegisterPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);

    // IMPORTANT: set redirect URL for email confirmation / recovery
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/reset`
        : undefined;

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: redirectTo },
    });

    setLoading(false);
    if (error) return setMsg(error.message);

    setMsg("Check your email to confirm your account (if confirmation is enabled).");
  }

  return (
    <>
      <h1 className="text-lg font-semibold">Create account</h1>
      <p className="mt-1 text-sm nasru-muted">Start building professional assessments in minutes.</p>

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
            minLength={8}
            autoComplete="new-password"
          />
          <p className="mt-1 text-xs nasru-muted">Use at least 8 characters.</p>
        </div>

        {msg && <p className={`text-sm ${msg.startsWith("Check") ? "text-emerald-300" : "text-red-400"}`}>{msg}</p>}

        <button disabled={loading} className="w-full nasru-btn px-4 py-2 neon-glow">
          {loading ? "Creating..." : "Create account"}
        </button>

        <p className="text-sm nasru-muted">
          Already have an account?{" "}
          <Link className="hover:text-white" href="/login">
            Sign in
          </Link>
        </p>
      </form>
    </>
  );
}
