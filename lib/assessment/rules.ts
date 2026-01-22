export type FindingSeverity = "Critical" | "High" | "Medium" | "Low";
export type Finding = {
  id: string;
  severity: FindingSeverity;
  title: string;
  whyItMatters: string;
  recommendation: string;
  mappedQuestions?: string[];
};

export function generateFindings(answers: Record<string, string>): Finding[] {
  const findings: Finding[] = [];
  const yn = (key: string) => (answers[key] || "").toLowerCase();

  if (yn("cloud.mfa") === "no" || yn("cloud.mfa") === "unknown") {
    findings.push({
      id: "f.mfa",
      severity: yn("cloud.mfa") === "no" ? "Critical" : "High",
      title: "Multi-factor authentication (MFA) is not consistently enforced",
      whyItMatters: "Lack of MFA significantly increases risk of account takeover via phishing or password reuse.",
      recommendation: "Enforce MFA for all email and admin accounts; confirm conditional access or equivalent controls.",
      mappedQuestions: ["cloud.mfa"],
    });
  }

  if (yn("bkp.exists") === "no" || yn("bkp.exists") === "unknown") {
    findings.push({
      id: "f.backups",
      severity: yn("bkp.exists") === "no" ? "Critical" : "High",
      title: "Backups are missing or not clearly defined",
      whyItMatters: "Without reliable backups, ransomware or accidental deletion can cause extended downtime and permanent data loss.",
      recommendation: "Implement monitored backups for critical data; define RPO/RTO targets; document locations and ownership.",
      mappedQuestions: ["bkp.exists"],
    });
  }

  if (yn("bkp.tested") === "no" || yn("bkp.tested") === "unknown") {
    findings.push({
      id: "f.restore-test",
      severity: yn("bkp.tested") === "no" ? "High" : "Medium",
      title: "Backup restores are not tested regularly",
      whyItMatters: "Backups that are never tested often fail during real incidents.",
      recommendation: "Perform quarterly restore tests and record results; remediate failures immediately.",
      mappedQuestions: ["bkp.tested"],
    });
  }

  if (yn("sec.endpoint_protection") === "no" || yn("sec.endpoint_protection") === "unknown") {
    findings.push({
      id: "f.endpoint",
      severity: yn("sec.endpoint_protection") === "no" ? "High" : "Medium",
      title: "Endpoint protection is missing or inconsistent",
      whyItMatters: "Endpoints are the most common entry point for malware and credential theft.",
      recommendation: "Standardize endpoint protection across all devices and verify coverage/reporting.",
      mappedQuestions: ["sec.endpoint_protection"],
    });
  }

  if (yn("devices.patching_process") === "no" || yn("devices.patching_process") === "unknown") {
    findings.push({
      id: "f.patching",
      severity: yn("devices.patching_process") === "no" ? "High" : "Medium",
      title: "No consistent patching/update process is documented",
      whyItMatters: "Unpatched systems are a leading cause of breaches and instability.",
      recommendation: "Implement a monthly patch cadence with visibility and exceptions tracking.",
      mappedQuestions: ["devices.patching_process"],
    });
  }

  if (yn("cloud.shared_accounts") === "yes") {
    findings.push({
      id: "f.shared-accounts",
      severity: "High",
      title: "Shared accounts are in use",
      whyItMatters: "Shared logins reduce accountability and increase risk when employees leave or credentials leak.",
      recommendation: "Eliminate shared logins; move to individual accounts and shared mailboxes with delegated access.",
      mappedQuestions: ["cloud.shared_accounts"],
    });
  }

  if (yn("sec.admin_separation") === "no" || yn("sec.admin_separation") === "unknown") {
    findings.push({
      id: "f.admin",
      severity: yn("sec.admin_separation") === "no" ? "High" : "Medium",
      title: "Admin privileges may be used for daily work",
      whyItMatters: "Admin compromise leads to full-environment compromise and faster ransomware spread.",
      recommendation: "Use separate admin accounts; enforce least privilege; review admin membership quarterly.",
      mappedQuestions: ["sec.admin_separation"],
    });
  }

  if (yn("pol.awareness") === "no" || yn("pol.awareness") === "unknown") {
    findings.push({
      id: "f.awareness",
      severity: "Medium",
      title: "Security awareness training is not consistent",
      whyItMatters: "Phishing remains the most common initial access vector for small businesses.",
      recommendation: "Implement lightweight annual training + periodic phishing simulations.",
      mappedQuestions: ["pol.awareness"],
    });
  }

  return findings;
}
