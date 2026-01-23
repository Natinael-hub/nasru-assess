import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">Nasru Assess</h1>
        <p className="mt-2 text-[rgb(var(--muted))]">
          Guided IT & cybersecurity assessments with instant branded PDF reports.
        </p>
        <div className="mt-6 flex gap-3">
          <Link className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95" href="/login">
            Sign in
          </Link>
          <Link className="rounded-xl border border-[rgb(var(--border))] px-4 py-2 hover:bg-white" href="/dashboard">
            Go to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
