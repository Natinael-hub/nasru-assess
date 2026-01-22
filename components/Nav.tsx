import Link from "next/link";

export function Nav() {
  return (
    <header className="border-b border-[rgb(var(--border))] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/dashboard" className="font-semibold tracking-tight">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[rgb(var(--accent))] neon-glow" />
          Nasru Assess
        </Link>
        <nav className="flex gap-4 text-sm text-[rgb(var(--muted))]">
          <Link className="hover:text-slate-900" href="/clients">Clients</Link>
          <Link className="hover:text-slate-900" href="/assessments/new">New Assessment</Link>
        </nav>
      </div>
    </header>
  );
}
