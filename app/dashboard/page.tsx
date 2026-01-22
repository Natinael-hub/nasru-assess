import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function Dashboard() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Start</h3>
            <p className="mt-1 text-sm text-[rgb(var(--muted))]">Create a client and run a guided assessment.</p>
            <div className="mt-4 flex gap-3">
              <Link className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95" href="/clients/new">
                New client
              </Link>
              <Link className="rounded-xl border border-[rgb(var(--border))] px-4 py-2 hover:bg-white" href="/assessments/new">
                New assessment
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Deliver</h3>
            <p className="mt-1 text-sm text-[rgb(var(--muted))]">Generate a branded PDF report after completing the wizard.</p>
            <p className="mt-3 text-sm text-[rgb(var(--muted))]">Tip: keep evidence attachments minimal; store only what you need.</p>
          </div>
        </div>
      </main>
    </>
  );
}
