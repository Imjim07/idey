export type CheckInProof = "own-phone" | "site-code" | "selfie";

export type CheckInStatus =
  | { kind: "on-time" }
  | { kind: "late"; minutes: number }
  | { kind: "not-in" }
  | { kind: "excused"; reason: string };

export type StaffCheckIn = {
  id: string;
  name: string;
  /** Job title, for example "Bursar". Not a permission level. */
  role: string;
  /** Server time of the check-in (ISO 8601), or null if there isn't one. */
  checkedInAt: string | null;
  proof: CheckInProof[];
  status: CheckInStatus;
};

export function statusLabel(status: CheckInStatus): string {
  switch (status.kind) {
    case "on-time":
      return "On time";
    case "late":
      return `Late ${status.minutes} min`;
    case "not-in":
      return "Not in yet";
    case "excused":
      return "Excused";
  }
}

const PROOF_LABELS: Record<CheckInProof, string> = {
  "own-phone": "Own phone",
  "site-code": "gate code",
  selfie: "selfie",
};

export function proofLabel(proof: CheckInProof[]): string {
  return proof.map((item) => PROOF_LABELS[item]).join(", ");
}

const timeFormat = new Intl.DateTimeFormat("en-NG", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Africa/Lagos",
});

/** "7:12 am", always in Lagos time whatever the viewer's clock says. */
export function formatTime(iso: string): string {
  return timeFormat.format(new Date(iso)).replace(/\s*([ap])\.?m\.?$/i, (_, m: string) => ` ${m.toLowerCase()}m`);
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}
