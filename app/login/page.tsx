"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function signIn() {
    setMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMsg(error.message);
    else window.location.href = "/dashboard";
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Sign in</h2>
        <p className="mt-1 text-sm text-[rgb(var(--muted))]">Use your Nasru team account.</p>

        <label className="mt-4 block text-sm">Email</label>
        <input className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="mt-3 block text-sm">Password</label>
        <input type="password" className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2" value={password} onChange={(e) => setPassword(e.target.value)} />

        {msg && <p className="mt-3 text-sm text-red-600">{msg}</p>}

        <button onClick={signIn} className="mt-5 w-full rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95">
          Sign in
        </button>
      </div>
    </main>
  );
}
