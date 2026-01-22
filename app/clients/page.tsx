import Link from "next/link";
import { Nav } from "@/components/Nav";
import { supabaseServer } from "@/lib/supabase/server";

export default async function ClientsPage() {
  const supabase = supabaseServer();
  const { data: clients } = await supabase.from("clients").select("id,name,industry,employee_count,created_at").order("created_at", { ascending: false });

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Clients</h2>
          <Link className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95" href="/clients/new">
            New client
          </Link>
        </div>

        <div className="mt-4 grid gap-3">
          {(clients || []).map((c: any) => (
            <Link key={c.id} href={`/clients/${c.id}`} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5 shadow-sm hover:bg-white">
              <div className="font-medium">{c.name}</div>
              <div className="mt-1 text-sm text-[rgb(var(--muted))]">{c.industry || "—"} • {c.employee_count ?? "—"} employees</div>
            </Link>
          ))}
          {(!clients || clients.length === 0) && (
            <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 text-sm text-[rgb(var(--muted))]">No clients yet. Create your first client.</div>
          )}
        </div>
      </main>
    </>
  );
}
