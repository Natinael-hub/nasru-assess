import Link from "next/link";
import { Nav } from "@/components/Nav";
import { requireUser } from "@/lib/auth/requireUser";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl p-6">
        <div className="nasru-card p-6">
          <h1 className="text-2xl font-semibold nasru-neon-text">Dashboard</h1>
          <p className="mt-2 text-sm nasru-muted">
            Signed in as <span className="text-white">{user.email}</span>
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Link href="/clients" className="nasru-card p-5">
              <div className="font-semibold">Clients</div>
              <div className="mt-1 text-sm nasru-muted">
                Create and manage clients, view assessment history.
              </div>
            </Link>

            <Link href="/assessments/new" className="nasru-card p-5">
              <div className="font-semibold">New Assessment</div>
              <div className="mt-1 text-sm nasru-muted">
                Start a guided IT & cybersecurity assessment workflow.
              </div>
            </Link>
          </div>

          <div className="mt-6">
            <Link href="/assessments/new" className="nasru-btn px-5 py-3 neon-glow inline-block">
              Start an assessment
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
