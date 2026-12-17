import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { SAMPLE_STAFF } from "@/lib/sample-staff";
import { formatTime, statusLabel, type CheckInStatus } from "@/lib/staff";
import { StatusPill, type Status } from "./status-pill";

const COUNTS: { label: string; value: number; status: Status; note: string }[] = [
  { label: "Arrived by 7:30", value: 42, status: "success", note: "On time" },
  { label: "Arrived after 7:30", value: 3, status: "late", note: "Late" },
  { label: "Not checked in", value: 2, status: "absent", note: "Not in yet" },
];

const PILL: Record<CheckInStatus["kind"], Status> = {
  "on-time": "success",
  late: "late",
  "not-in": "absent",
  excused: "corrected",
};

const STAFF = SAMPLE_STAFF.slice(0, 4);

/** Both sides of one event: the teacher's phone, and what the owner sees. */
export function HeroMockup() {
  return (
    <figure className="shell">
      <div className="mx-auto flex max-w-[960px] items-end justify-center gap-6">
        <div className="min-w-0 flex-1 rounded-card bg-paper p-4 shadow-2 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-subheading font-semibold">Staff today</p>
            <p className="text-caption text-slate">Monday 7 December, 8:00 am</p>
          </div>

          <dl className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-3">
            {COUNTS.map((count) => (
              <div key={count.label} className="flex items-center justify-between gap-3 rounded-card border border-fog px-4 py-2 sm:flex-col sm:items-start sm:py-4">
                <dt className="text-caption text-slate">{count.label}</dt>
                <dd className="flex items-center gap-3">
                  <span className="text-[28px] leading-tight font-semibold">{count.value}</span>
                  <StatusPill status={count.status}>{count.note}</StatusPill>
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-2 divide-y divide-fog">
            {STAFF.map((person) => (
              <li key={person.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-label">{person.name}</p>
                  <p className="text-caption text-slate">{person.role}</p>
                </div>
                <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <span className="text-caption text-graphite">{person.checkedInAt ? formatTime(person.checkedInAt) : "No check-in"}</span>
                  <span className="flex justify-end sm:w-[116px]">
                    <StatusPill status={PILL[person.status.kind]}>{statusLabel(person.status)}</StatusPill>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden w-[232px] shrink-0 rounded-[32px] bg-carbon p-2 shadow-2 lg:block">
          <div className="flex h-[432px] flex-col items-center justify-center rounded-[24px] bg-success px-4 text-center text-paper">
            <CheckIcon weight="bold" size={96} aria-hidden="true" />
            <p className="mt-3 text-[28px] leading-tight font-semibold tracking-[-0.02em]">CHECKED IN</p>
            <p className="mt-4 text-subheading font-semibold">Blessing Eze</p>
            <p className="text-subheading">7:21 am, main gate</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-caption text-carbon">
        Sample screens with made-up names.
      </figcaption>
    </figure>
  );
}
