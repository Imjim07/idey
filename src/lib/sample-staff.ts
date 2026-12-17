import type { StaffCheckIn } from "./staff";

/** Made-up staff for the landing-page mockup and the staff table demo. */
export const SAMPLE_STAFF: StaffCheckIn[] = [
  {
    id: "s1", name: "Chinedu Obi", role: "Mathematics", checkedInAt: "2026-12-07T07:12:00+01:00",
    proof: ["own-phone", "site-code", "selfie"], status: { kind: "on-time" },
  },
  {
    id: "s2", name: "Blessing Eze", role: "Primary 4", checkedInAt: "2026-12-07T07:21:00+01:00",
    proof: ["own-phone", "site-code", "selfie"], status: { kind: "on-time" },
  },
  {
    id: "s3", name: "Yusuf Abdullahi", role: "Driver", checkedInAt: "2026-12-07T07:44:00+01:00",
    proof: ["own-phone", "site-code", "selfie"], status: { kind: "late", minutes: 14 },
  },
  {
    id: "s4", name: "Folake Adeyemi", role: "Front office", checkedInAt: null,
    proof: [], status: { kind: "not-in" },
  },
  {
    id: "s5", name: "Emeka Nwankwo", role: "Bursar", checkedInAt: "2026-12-07T07:05:00+01:00",
    proof: ["own-phone", "site-code", "selfie"], status: { kind: "on-time" },
  },
  {
    id: "s6", name: "Grace Okon", role: "Primary 2", checkedInAt: null,
    proof: [], status: { kind: "excused", reason: "Hospital appointment" },
  },
];
