import Link from "next/link";
import { Nav } from "@/components/Nav";
import { supabaseServer } from "@/lib/supabase/server";

export default async function ClientDetail({ params }: { params: any }) {
  const supabase = supabaseServer();
  const clientId = params.id as string;

  const { data: client } = await supabase
    .from("clients")
    .select("*")
    .eq("id", clientId)
    .single();

  const { data: assessments } = await supabase
    .from("assessments")
    .select("id,title,status,created_at")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false });

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">
              {client?.name || "Client"}
            </h2>
            <p className="mt-1 text-sm text-[rgb(var(--muted))]">
              {client?.industry || "—"} • {client?.employee_count ?? "—"} employees
            </p>
          </div>

          <Link
            className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95"
            href="/assessments/new"
          >
            New assessment
          </Link>
        </div>

        <h3 className="mt-6 text-lg font-semibold">Assessments</h3>

        <div className="mt-2 grid gap-3">
          {(assessments || []).map((a: any) => (
            <Link
              key={a.id}
              href={`/assessments/${a.id}/wizard`}
              className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5 shadow-sm hover:bg-white"
            >
              <div className="font-medium">{a.title}</div>
              <div className="mt-1 text-sm text-[rgb(var(--muted))]">
                {a.status} •{" "}
                {new Date(a.created_at).toISOString().slice(0, 10)}
              </div>
            </Link>
          ))}

          {(!assessments || assessments.length === 0) && (
            <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 text-sm text-[rgb(var(--muted))]">
              No assessments yet.
            </div>
          )}
        </div>
      </main>
    </>
  );
}
