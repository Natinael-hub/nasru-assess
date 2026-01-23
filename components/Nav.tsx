import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 nasru-glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        
        {/* Brand */}
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[rgb(var(--accent))] neon-glow" />
          <div className="leading-tight">
            <div className="text-lg font-semibold nasru-neon-text">
              Nasru Assess
            </div>
            <div className="text-xs nasru-muted">
              Nasru IT &amp; Cybersecurity Tools
            </div>
          </div>
        </Link>

        {/* Nav actions */}
        <nav className="flex items-center gap-6 text-sm nasru-muted">
          <Link
            href="/clients"
            className="hover:text-white transition-colors"
          >
            Clients
          </Link>

          <Link
            href="/assessments/new"
            className="nasru-btn px-4 py-2 neon-glow"
          >
            New Assessment
          </Link>

          {/* Client-side logout (safe) */}
          <LogoutButton />
        </nav>
      </div>
    </header>
  );
}
