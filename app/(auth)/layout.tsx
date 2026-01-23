import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md nasru-card p-6">
        <div className="mb-6">
          <div className="text-2xl font-semibold nasru-neon-text">Nasru Assess</div>
          <div className="text-sm nasru-muted">Nasru IT &amp; Cybersecurity Tools</div>
        </div>
        {children}
      </div>
    </div>
  );
}
