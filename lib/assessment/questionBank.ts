export type AnswerType = "yesno" | "yesno-unknown" | "text" | "number";

export type Question = {
  id: string;
  section: string;
  prompt: string;
  type: AnswerType;
  help?: string;
  evidenceSuggested?: boolean;
};

export const SECTIONS = [
  "Company Overview",
  "Users & Devices",
  "Email & Cloud",
  "Network",
  "Security Controls",
  "Backups & Recovery",
  "Policies & Training",
  "Pain Points & Priorities",
] as const;

export const QUESTIONS: Question[] = [
  { id: "company.industry", section: "Company Overview", prompt: "Industry / business type", type: "text" },
  { id: "company.employee_count", section: "Company Overview", prompt: "Number of employees", type: "number" },
  { id: "company.work_mode", section: "Company Overview", prompt: "Work model (Office/Remote/Hybrid)", type: "text" },
  { id: "company.it_owner", section: "Company Overview", prompt: "Is there a dedicated IT owner?", type: "yesno-unknown" },
  { id: "company.insurance", section: "Company Overview", prompt: "Do you have cyber insurance?", type: "yesno-unknown" },

  { id: "devices.count", section: "Users & Devices", prompt: "Approx. number of work computers (laptops/desktops)", type: "number" },
  { id: "devices.owned", section: "Users & Devices", prompt: "Are devices company-owned (not personal)?", type: "yesno-unknown" },
  { id: "devices.os_mix", section: "Users & Devices", prompt: "Operating systems in use (Windows/Mac/Mixed)", type: "text" },
  { id: "devices.mobile", section: "Users & Devices", prompt: "Do employees use mobile devices for work email/files?", type: "yesno-unknown" },
  { id: "devices.patching_process", section: "Users & Devices", prompt: "Is there a regular patching/update process?", type: "yesno-unknown", evidenceSuggested: true },

  { id: "cloud.email_provider", section: "Email & Cloud", prompt: "Email provider (Microsoft 365 / Google Workspace / Other)", type: "text" },
  { id: "cloud.mfa", section: "Email & Cloud", prompt: "Is MFA enforced for all email accounts?", type: "yesno-unknown", evidenceSuggested: true },
  { id: "cloud.shared_accounts", section: "Email & Cloud", prompt: "Any shared accounts (shared logins)?", type: "yesno-unknown" },
  { id: "cloud.file_storage", section: "Email & Cloud", prompt: "Primary file storage (OneDrive/SharePoint/Drive/Dropbox/Local)", type: "text" },
  { id: "cloud.admin_count", section: "Email & Cloud", prompt: "How many global admins exist?", type: "number" },

  { id: "net.firewall", section: "Network", prompt: "Is there a business-grade firewall/router managed centrally?", type: "yesno-unknown" },
  { id: "net.guest_wifi", section: "Network", prompt: "Is guest Wi-Fi separated from business Wi-Fi?", type: "yesno-unknown" },
  { id: "net.remote_access", section: "Network", prompt: "Is remote access in use (VPN/RDP/Other)?", type: "yesno-unknown" },
  { id: "net.network_docs", section: "Network", prompt: "Is there basic network documentation (ISP, equipment, credentials stored securely)?", type: "yesno-unknown" },

  { id: "sec.endpoint_protection", section: "Security Controls", prompt: "Endpoint protection/AV deployed on all devices?", type: "yesno-unknown" },
  { id: "sec.edr_mdr", section: "Security Controls", prompt: "Is EDR/MDR in place (managed detection/response)?", type: "yesno-unknown" },
  { id: "sec.password_manager", section: "Security Controls", prompt: "Is a password manager used by staff?", type: "yesno-unknown" },
  { id: "sec.admin_separation", section: "Security Controls", prompt: "Separate admin accounts (no daily-use admin)?", type: "yesno-unknown" },
  { id: "sec.incident_plan", section: "Security Controls", prompt: "Is there an incident response plan/checklist?", type: "yesno-unknown" },

  { id: "bkp.exists", section: "Backups & Recovery", prompt: "Are backups in place for critical data/systems?", type: "yesno-unknown" },
  { id: "bkp.frequency", section: "Backups & Recovery", prompt: "Backup frequency (daily/weekly/unknown)", type: "text" },
  { id: "bkp.tested", section: "Backups & Recovery", prompt: "Have restores been tested in the last 6 months?", type: "yesno-unknown" },

  { id: "pol.acceptable_use", section: "Policies & Training", prompt: "Acceptable Use / basic IT policy exists?", type: "yesno-unknown" },
  { id: "pol.awareness", section: "Policies & Training", prompt: "Security awareness training conducted at least annually?", type: "yesno-unknown" },

  { id: "pain.top_issues", section: "Pain Points & Priorities", prompt: "Top recurring IT issues (brief)", type: "text" },
  { id: "pain.biggest_risk", section: "Pain Points & Priorities", prompt: "Biggest worry (downtime, ransomware, compliance, etc.)", type: "text" },
  { id: "pain.priority_30", section: "Pain Points & Priorities", prompt: "What must improve in the next 30 days?", type: "text" },
];
