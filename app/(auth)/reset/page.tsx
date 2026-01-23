"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function ResetPage() {
  const supabase = supabaseBrowser();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // When user lands here from email, Supabase sets a recovery session.
    // We'll just enable the form.
    setReady(true);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const { error } = await supabase.auth.updateUser({ password });
    if (error) return setMsg(error.message);

    setMsg("Password updated. Redirecting...");
    setTimeout(() => (window.location.href = "/dashboard"), 800);
  }

  return (
    <>
      <h1 className="text-lg font-semibold">Set new password</h1>
      <p className="mt-1 text-sm nasru-muted">Choose a strong password.</p>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div>
          <label className="text-sm">New password</label>
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 p-2 text-white"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
          />
        </div>

        {msg && <p className={`text-sm ${msg.startsWith("Password updated") ? "text-emerald-300" : "text-red-400"}`}>{msg}</p>}

        <button disabled={!ready} className="w-full nasru-btn px-4 py-2 neon-glow">
          Update password
        </button>
      </form>
    </>
  );
}
