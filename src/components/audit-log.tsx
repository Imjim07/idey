import { StatusPill, type Status } from "./status-pill";

type Row = { time: string; who: string; where: string; what: string; proof: string; status: Status; result: string };

const ROWS: Row[] = [
  {
    time: "5:52 am", who: "Sunday Okafor", where: "Main gate", what: "Started day shift",
    proof: "Own phone, gate code, selfie", status: "success", result: "On time",
  },
  {
    time: "6:17 am", who: "Ibrahim Musa", where: "Back gate", what: "Started day shift",
    proof: "Own phone, gate code, selfie", status: "late", result: "Late 17 min",
  },
  {
    time: "9:05 am", who: "Adaeze Nwosu, admin", where: "Back gate",
    what: "Added a note to the 6:17 am entry: supervisor kept him at the main gate",
    proof: "Admin name and reason", status: "corrected", result: "Corrected",
  },
  {
    time: "11:40 am", who: "Tunde Bakare", where: "Generator 1", what: "Received 500 litres of diesel",
    proof: "Receipt photo", status: "success", result: "Logged",
  },
  {
    time: "6:10 pm", who: "Tunde Bakare", where: "Generator 1",
    what: "6 hours run should use 96 litres. The tank is down 134.",
    proof: "Meter and tank photos", status: "mismatch", result: "38 litre gap",
  },
];

const COLUMNS = ["Time", "Who", "Where", "What happened", "Proof", "Result"];

/** A real table on wide screens; each row becomes a stacked card on phones. */
export function AuditLog() {
  return (
    <div className="overflow-hidden rounded-table border border-fog bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fog px-5 py-4">
        <p className="text-label">Estate log, Monday 7 December</p>
        <span className="rounded-pill border border-fog px-3 py-1 text-caption font-semibold">Sample</span>
      </div>
      <table role="table" className="block w-full text-left lg:table">
        <caption className="sr-only">Sample log for one day at an estate, with made-up names</caption>
        <thead role="rowgroup" className="sr-only lg:not-sr-only lg:table-header-group">
          <tr role="row" className="lg:border-b lg:border-fog">
            {COLUMNS.map((column) => (
              <th role="columnheader" key={column} scope="col" className="px-5 py-3 text-caption font-semibold">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-fog lg:table-row-group">
          {ROWS.map((row) => (
            <tr role="row" key={row.time} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-4 text-[14px] leading-normal text-graphite lg:table-row lg:[&>td]:px-5 lg:[&>td]:py-4 lg:[&>td]:align-top">
              <td role="cell" className="order-1 whitespace-nowrap">{row.time}</td>
              <td role="cell" className="order-3 col-span-2 font-semibold text-carbon">{row.who}</td>
              <td role="cell" className="order-4 col-span-2 lg:whitespace-nowrap">{row.where}</td>
              <td role="cell" className="order-5 col-span-2 text-carbon">{row.what}</td>
              <td role="cell" className="order-6 col-span-2">
                <span className="lg:hidden">Proof: </span>
                {row.proof}
              </td>
              <td role="cell" className="order-2"><StatusPill status={row.status}>{row.result}</StatusPill></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
