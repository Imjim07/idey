import { CheckCircleIcon, ClockIcon, PencilSimpleIcon, WarningIcon, XCircleIcon } from "@phosphor-icons/react/dist/ssr";

const STYLES = {
  success: { className: "bg-success-wash text-success", Icon: CheckCircleIcon },
  late: { className: "bg-warning-wash text-warning", Icon: ClockIcon },
  absent: { className: "bg-danger-wash text-danger", Icon: XCircleIcon },
  mismatch: { className: "bg-danger-wash text-danger", Icon: WarningIcon },
  corrected: { className: "bg-mist text-carbon", Icon: PencilSimpleIcon },
};

export type Status = keyof typeof STYLES;

export function StatusPill({ status, children }: { status: Status; children: React.ReactNode }) {
  const { className, Icon } = STYLES[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-pill py-1 pr-2.5 pl-1.5 text-caption font-semibold whitespace-nowrap ${className}`}>
      <Icon weight="fill" size={16} aria-hidden="true" />
      {children}
    </span>
  );
}
