import Link from "next/link";
import { Nav } from "@/components/Nav";
import { requireUser } from "@/lib/auth/requireUser";
import { supabaseServer } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const user = await requireUser();
  const supabase = await supabaseServer();

  // Quick stats
  const [{ count: clientsCount }, { count: assessmentsCount }, { count: inProgressCount }] =
    await Promise.all([
      supabase
        .from("clients")
        .select("id", { count: "exact", head: true })
        .eq("owner_user_id", user.id),
      supabase
        .from("assessments")
        .select("id", { count: "exact", head: true })
        .eq("owner_user_id", user.id),
      supabase
        .from("assessments")
        .select("id", { count: "exact", head: true })
        .eq("owner_user_id", user.id)
        .eq("status", "in_progress"),
    ]);

  // Recent assessments
  const { data: recent } = await supabase
    .from("assessments")
    .select("id,title,status,created_at,client_id")
    .eq("owner_user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(6);

  // Pull client names for the recent list (simple + reliable)
  const clientIds = Array.from(new Set((recent || []).map((r: any) => r.client_id).filter(Boolean)));
  const { data: clientRows } = clientIds.length
    ? await supabase.from("clients").select("id,name").in("id", clientIds)
    : { data: [] as any[] };

  const clientNameById = new Map<string, string>((clientRows || []).map((c: any) => [c.id, c.name]));

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl p-6 space-y-6">
        {/* Header */}
        <section className="nasru-card p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold nasru-neon-text">Dashboard</h1>
              <p className="mt-1 text-sm nasru-muted">
                Signed in as <span className="text-white">{user.email}</span>
              </p>
            </div>

            <div className="flex gap-3">
              <Link href="/clients" className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10 transition">
                View clients
              </Link>
              <Link href="/assessments/new" className="nasru-btn px-4 py-2 neon-glow text-sm">
                New assessment
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="nasru-card p-5">
            <div className="text-sm nasru-muted">Clients</div>
            <div className="mt-2 text-3xl font-semibold">{clientsCount ?? 0}</div>
            <div className="mt-2 text-xs nasru-muted">Organizations you manage in Nasru Assess</div>
          </div>

          <div className="nasru-card p-5">
            <div className="text-sm nasru-muted">Assessments</div>
            <div className="mt-2 text-3xl font-semibold">{assessmentsCount ?? 0}</div>
            <div className="mt-2 text-xs nasru-muted">Total assessments created</div>
          </div>

          <div className="nasru-card p-5">
            <div className="text-sm nasru-muted">In progress</div>
            <div className="mt-2 text-3xl font-semibold">{inProgressCount ?? 0}</div>
            <div className="mt-2 text-xs nasru-muted">Assessments not finished yet</div>
          </div>
        </section>

        {/* Quick actions */}
        <section className="grid gap-4 md:grid-cols-2">
          <Link href="/clients" className="nasru-card p-6 hover:bg-white/10 transition">
            <div className="font-semibold">Clients</div>
            <div className="mt-1 text-sm nasru-muted">
              Create and manage clients, view assessment history.
            </div>
          </Link>

          <Link href="/assessments/new" className="nasru-card p-6 hover:bg-white/10 transition">
            <div className="font-semibold">New Assessment</div>
            <div className="mt-1 text-sm nasru-muted">
              Start a guided IT & cybersecurity assessment workflow.
            </div>
          </Link>
        </section>

        {/* Recent */}
        <section className="nasru-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent assessments</h2>
            <Link href="/clients" className="text-sm nasru-muted hover:text-white transition">
              Go to clients →
            </Link>
          </div>

          <div className="mt-4 grid gap-3">
            {(recent || []).map((a: any) => {
              const clientName = clientNameById.get(a.client_id) || "Client";
              const date = a.created_at ? new Date(a.created_at).toISOString().slice(0, 10) : "";
              const isDone = a.status === "completed" || a.status === "done";

              return (
                <div key={a.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <div className="font-medium">
                        {a.title || "Assessment"}{" "}
                        <span className="text-xs nasru-muted">• {clientName}</span>
                      </div>
                      <div className="mt-1 text-sm nasru-muted">
                        {a.status || "—"} {date ? `• ${date}` : ""}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/assessments/${a.id}/wizard`}
                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10 transition"
                      >
                        Open wizard
                      </Link>

                      <Link
                        href={`/assessments/${a.id}/report`}
                        className={`rounded-xl px-3 py-2 text-sm transition ${
                          isDone
                            ? "nasru-btn neon-glow"
                            : "border border-white/10 bg-white/5 hover:bg-white/10"
                        }`}
                      >
                        View report
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}

            {(!recent || recent.length === 0) && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm nasru-muted">
                No assessments yet. Start your first one to generate a branded report.
                <div className="mt-3">
                  <Link href="/assessments/new" className="nasru-btn px-4 py-2 neon-glow inline-block text-sm">
                    Start an assessment
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
