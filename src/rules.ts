export type Severity = "high" | "medium" | "low";
export type Finding = {
  ruleId: string;
  severity: Severity;
  title: string;
  detail: string;
  file: string;
  line?: number;
};

export function scanTicket(title: string, body: string, patternSource: string): Finding[] {
  const source = `${title}\n${body || ""}`;
  let re: RegExp;
  try {
    re = new RegExp(patternSource, "i");
  } catch {
    re = /(#\d+|[A-Z][A-Z0-9]+-\d+)/;
  }
  if (re.test(source)) return [];
  return [{
    ruleId: "missing-ticket",
    severity: "high",
    title: "No ticket/issue key found in PR title or body",
    detail: `Pattern: ${patternSource}`,
    file: "pull_request",
  }];
}
