import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StaffTable } from "@/components/staff-table";
import { Wordmark } from "@/components/wordmark";
import { SAMPLE_STAFF } from "@/lib/sample-staff";

export const metadata: Metadata = {
  title: "Staff table demo (sample data)",
  robots: { index: false, follow: false },
};

export default function StaffTableDemo() {
  // Kept off the live site unless SHOW_DEMO=true is set at build time.
  if (process.env.NODE_ENV === "production" && process.env.SHOW_DEMO !== "true") notFound();

  return (
    <main className="shell py-10 md:py-16">
      <Wordmark />
      <h1 className="mt-8 text-heading">Staff table</h1>
      <p className="mt-2 max-w-[600px] text-graphite">
        Component demo for the Phase 1 owner dashboard. The names are made up and nothing here is live.
      </p>
      <div className="mt-8">
        <StaffTable rows={SAMPLE_STAFF} title="Staff today" description="Monday 7 December · arrive by 7:30 am" />
      </div>
    </main>
  );
}
