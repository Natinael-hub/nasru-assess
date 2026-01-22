import type { FindingSeverity, Finding } from "./rules";

const weights: Record<FindingSeverity, number> = {
  Critical: 25,
  High: 15,
  Medium: 8,
  Low: 3,
};

export function score(findings: Finding[]) {
  const total = findings.reduce((sum, f) => sum + weights[f.severity], 0);
  const capped = Math.min(100, total);

  let level: "Low" | "Moderate" | "Elevated" | "Severe" = "Low";
  if (capped >= 75) level = "Severe";
  else if (capped >= 50) level = "Elevated";
  else if (capped >= 25) level = "Moderate";

  return { score: capped, level };
}
