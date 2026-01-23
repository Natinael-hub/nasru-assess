"use client";

import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function ForgotPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);

    const redirectTo = `${window.location.origin}/reset`;

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo,
    });

    setLoading(false);
    if (error) return setMsg(error.message);

    setMsg("If the email exists, you’ll receive a password reset link.");
  }

  return (
    <>
      <h1 className="text-lg font-semibold">Reset password</h1>
      <p className="mt-1 text-sm nasru-muted">We’ll email you a reset link.</p>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div>
          <label className="text-sm">Email</label>
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-2 text-white"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {msg && <p className="text-sm text-emerald-300">{msg}</p>}

        <button disabled={loading} className="w-full nasru-btn px-4 py-2 neon-glow">
          {loading ? "Sending..." : "Send reset link"}
        </button>

        <Link className="text-sm nasru-muted hover:text-white" href="/login">
          Back to sign in
        </Link>
      </form>
    </>
  );
}
