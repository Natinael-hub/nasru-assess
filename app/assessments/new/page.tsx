"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

type Client = { id: string; name: string };

export default function NewAssessmentPage() {
  const supabase = supabaseBrowser();
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState("");
  const [assessorName, setAssessorName] = useState("Natinael Bekele");
  const [scope, setScope] = useState("High-level IT & cybersecurity assessment");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data: userRes } = await supabase.auth.getUser();
      if (!userRes.user) return;

      const { data } = await supabase
        .from("clients")
        .select("id,name")
        .order("created_at", { ascending: false });

      setClients((data || []) as Client[]);
    })();
  }, [supabase]);

  async function createAssessment() {
    setMsg(null);

    const { data: userRes } = await supabase.auth.getUser();
    const user = userRes.user;

    if (!user) return setMsg("Not signed in");
    if (!clientId) return setMsg("Select a client");

    const { data, error } = await supabase
      .from("assessments")
      .insert({
        owner_user_id: user.id,
        client_id: clientId,
        assessor_name: assessorName,
        scope,
        status: "in_progress",
      })
      .select("id")
      .single();

    if (error) setMsg(error.message);
    else window.location.href = `/assessments/${data.id}/wizard`;
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h2 className="text-2xl font-semibold">New Assessment</h2>

      <div className="mt-4 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
        <label className="text-sm">Client</label>
        <select
          className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2"
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
        >
          <option value="">Select…</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <label className="mt-3 block text-sm">Assessor name</label>
        <input
          className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2"
          value={assessorName}
          onChange={(e) => setAssessorName(e.target.value)}
        />

        <label className="mt-3 block text-sm">Scope</label>
        <textarea
          className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2"
          rows={3}
          value={scope}
          onChange={(e) => setScope(e.target.value)}
        />

        {msg && <p className="mt-3 text-sm text-red-600">{msg}</p>}

        <button
          onClick={createAssessment}
          className="mt-5 rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95"
        >
          Start assessment wizard
        </button>
      </div>
    </main>
  );
}
