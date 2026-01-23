import { generateFindings } from "./rules";
import { score } from "./scoring";

export function buildReportSummary(
  answers: Record<string, string>,
  meta: { clientName: string; assessorName?: string; scope?: string; dateISO: string }
) {
  const findings = generateFindings(answers);
  const rating = score(findings);

  const prioritized = [...findings].sort((a, b) => {
    const order = { Critical: 0, High: 1, Medium: 2, Low: 3 } as const;
    return order[a.severity] - order[b.severity];
  });

  const nextSteps = [
    "Implement prioritized controls (MFA, backups, patching).",
    "Consider Managed IT + Managed Security to maintain controls continuously.",
    "Schedule a 30-day follow-up to verify remediation progress.",
  ];

  return {
    meta,
    rating,
    findings: prioritized,
    nextSteps,
    disclaimer:
      "This report is based on information provided by the client and limited observation. It is not a penetration test or forensic investigation.",
  };
}
