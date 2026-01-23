import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Nasru Assess — Nasru IT & Cybersecurity Tools",
  description:
    "Guided IT & cybersecurity assessments with instant branded PDF reports — by Nasru Technologies.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}

        <footer className="mt-16 border-t border-white/10 py-8 text-center text-sm nasru-muted">
          © {new Date().getFullYear()} Nasru Technologies • Nasru Assess — IT & Cybersecurity Tools
        </footer>
      </body>
    </html>
  );
}
