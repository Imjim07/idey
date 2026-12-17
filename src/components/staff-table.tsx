import { CheckCircleIcon, ClockIcon, MinusCircleIcon, XCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@/components/ui/frame";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatTime, initials, proofLabel, statusLabel, type CheckInStatus, type StaffCheckIn } from "@/lib/staff";

const BADGES: Record<CheckInStatus["kind"], { variant: BadgeProps["variant"]; Icon: typeof CheckCircleIcon; className?: string }> = {
  "on-time": { variant: "success", Icon: CheckCircleIcon },
  // At the default 8% tint, warning text is 4.506:1. 6% gives 4.63:1.
  late: { variant: "warning", Icon: ClockIcon, className: "bg-warning/6" },
  // "error" is coss ui's tinted red. Its solid "destructive" would be louder than any other status.
  "not-in": { variant: "error", Icon: XCircleIcon },
  excused: { variant: "outline", Icon: MinusCircleIcon },
};

export function StatusBadge({ status }: { status: CheckInStatus }) {
  const { variant, Icon, className } = BADGES[status.kind];
  return (
    <Badge variant={variant} className={`h-auto rounded-full py-0.5 pr-2.5 pl-1.5 text-xs font-semibold sm:h-auto sm:text-xs ${className ?? ""}`}>
      <Icon weight="fill" aria-hidden="true" className="size-4 opacity-100 sm:size-4" />
      {statusLabel(status)}
    </Badge>
  );
}

const CELL = "max-sm:block max-sm:p-0 max-sm:whitespace-normal sm:px-4 sm:py-3";

/**
 * Today's staff check-ins. A table from 640px up; below that, each row is a
 * stacked card so nothing scrolls sideways.
 */
export function StaffTable({ rows, title, description }: { rows: StaffCheckIn[]; title: string; description?: string }) {
  return (
    <Frame>
      <FrameHeader>
        <FrameTitle className="text-base">{title}</FrameTitle>
        {description && <FrameDescription className="text-graphite">{description}</FrameDescription>}
      </FrameHeader>
      <FramePanel className="p-0">
        <Table role="table" className="max-sm:block">
          <TableHeader role="rowgroup" className="max-sm:sr-only">
            <TableRow role="row" className="hover:bg-transparent">
              {["Staff", "Time", "Proof", "Status"].map((column) => (
                <TableHead role="columnheader" key={column} scope="col" className="h-11 px-4 text-xs font-semibold text-foreground">
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody role="rowgroup" className="max-sm:block">
            {rows.map((row) => (
              <TableRow
                role="row"
                key={row.id}
                className="text-graphite max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:gap-x-3 max-sm:gap-y-2 max-sm:p-4"
              >
                <TableCell role="cell" className={`${CELL} max-sm:col-start-1 max-sm:row-start-1`}>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9 text-xs font-semibold text-carbon">
                      <AvatarFallback>{initials(row.name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 leading-snug">
                      <p className="font-semibold text-carbon">{row.name}</p>
                      <p className="text-xs text-slate">{row.role}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell role="cell" className={`${CELL} max-sm:col-span-2 max-sm:pl-12`}>
                  {row.checkedInAt ? (
                    <time dateTime={row.checkedInAt}>{formatTime(row.checkedInAt)}</time>
                  ) : (
                    <span>No check-in</span>
                  )}
                </TableCell>
                <TableCell role="cell" className={`${CELL} max-sm:col-span-2 max-sm:pl-12`}>
                  {row.status.kind === "excused" ? (
                    <span>Excused: {row.status.reason}</span>
                  ) : row.proof.length > 0 ? (
                    <>
                      <span className="sm:sr-only">Proof: </span>
                      {proofLabel(row.proof)}
                    </>
                  ) : (
                    <span>None yet</span>
                  )}
                </TableCell>
                <TableCell role="cell" className={`${CELL} max-sm:col-start-2 max-sm:row-start-1 max-sm:self-center`}>
                  <StatusBadge status={row.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
