"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Nav } from "@/components/Nav";

export default function NewClientPage() {
  const supabase = supabaseBrowser();
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [employeeCount, setEmployeeCount] = useState<number | "">("");
  const [contactEmail, setContactEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function createClient() {
    setMsg(null);
    const { data: userRes } = await supabase.auth.getUser();
    const user = userRes.user;
    if (!user) return setMsg("Not signed in");

    const { data, error } = await supabase
      .from("clients")
      .insert({
        owner_user_id: user.id,
        name,
        industry,
        employee_count: employeeCount === "" ? null : employeeCount,
        primary_contact_email: contactEmail,
      })
      .select("id")
      .single();

    if (error) setMsg(error.message);
    else window.location.href = `/clients/${data.id}`;
  }

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl p-6">
        <h2 className="text-2xl font-semibold">New Client</h2>
        <div className="mt-4 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
          <label className="text-sm">Company name</label>
          <input className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2" value={name} onChange={(e) => setName(e.target.value)} />

          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-sm">Industry</label>
              <input className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2" value={industry} onChange={(e) => setIndustry(e.target.value)} />
            </div>
            <div>
              <label className="text-sm">Employee count</label>
              <input type="number" className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2" value={employeeCount} onChange={(e) => setEmployeeCount(e.target.value === "" ? "" : Number(e.target.value))} />
            </div>
          </div>

          <label className="mt-3 block text-sm">Primary contact email</label>
          <input className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] bg-white p-2" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />

          {msg && <p className="mt-3 text-sm text-red-600">{msg}</p>}

          <button onClick={createClient} className="mt-5 rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95">
            Create client
          </button>
        </div>
      </main>
    </>
  );
}
