import Link from "next/link";

export function ReportPreview({ summary, assessmentId }: { summary: any; assessmentId: string }) {
  const badgeClass = "rounded-full border border-[rgb(var(--border))] bg-white px-2 py-0.5 text-xs";
  return (
    <div className="grid gap-4">
      <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Assessment Report</h2>
            <p className="mt-1 text-sm text-[rgb(var(--muted))]">Client: {summary.meta.clientName} • Date: {summary.meta.dateISO}</p>
          </div>
          <Link className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95" href={`/api/pdf/${assessmentId}`}>
            Download PDF
          </Link>
        </div>

        <div className="mt-4 rounded-xl border border-[rgb(var(--border))] bg-white p-4">
          <div className="text-sm text-[rgb(var(--muted))]">Overall Risk Rating</div>
          <div className="mt-1 text-3xl font-semibold">{summary.rating.score}/100</div>
          <div className="text-sm">Level: <span className="font-medium">{summary.rating.level}</span></div>
        </div>

        <h3 className="mt-6 text-lg font-semibold">Key Findings</h3>
        <div className="mt-2 grid gap-3">
          {summary.findings.map((f: any) => (
            <div key={f.id} className="rounded-xl border border-[rgb(var(--border))] bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="font-medium">{f.title}</div>
                <span className={badgeClass}>{f.severity}</span>
              </div>
              <div className="mt-2 text-sm text-[rgb(var(--muted))]">{f.whyItMatters}</div>
              <div className="mt-2 text-sm"><span className="font-medium">Recommendation:</span> {f.recommendation}</div>
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-lg font-semibold">Next Steps</h3>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {summary.nextSteps.map((s: string, i: number) => <li key={i}>{s}</li>)}
        </ul>

        <h3 className="mt-6 text-lg font-semibold">Scope & Limitations</h3>
        <p className="mt-2 text-sm text-[rgb(var(--muted))]">{summary.disclaimer}</p>
      </div>
    </div>
  );
}
