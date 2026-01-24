import Link from "next/link";
import { Nav } from "@/components/Nav";
import { supabaseServer } from "@/lib/supabase/server";

export default async function ClientDetail(props: any) {
  const params = await props?.params; // Next 15 safe
  const clientId = String(params?.id);

  const supabase = await supabaseServer();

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
            <h2 className="text-2xl font-semibold">{client?.name || "Client"}</h2>
            <p className="mt-1 text-sm nasru-muted">
              {client?.industry || "—"} • {client?.employee_count ?? "—"} employees
            </p>
          </div>

          <Link
            className="nasru-btn px-4 py-2 neon-glow"
            href="/assessments/new"
          >
            New assessment
          </Link>
        </div>

        <h3 className="mt-6 text-lg font-semibold">Assessments</h3>

        <div className="mt-3 grid gap-3">
          {(assessments || []).map((a: any) => (
            <Link
              key={a.id}
              href={`/assessments/${a.id}/wizard`}
              className="nasru-card p-5 hover:bg-white/10 transition"
            >
              <div className="font-medium">{a.title}</div>
              <div className="mt-1 text-sm nasru-muted">
                {a.status} • {new Date(a.created_at).toISOString().slice(0, 10)}
              </div>
            </Link>
          ))}

          {(!assessments || assessments.length === 0) && (
            <div className="nasru-card p-6 text-sm nasru-muted">
              No assessments yet.
            </div>
          )}
        </div>
      </main>
    </>
  );
}
