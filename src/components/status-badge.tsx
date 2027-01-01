import { Badge } from "@chriscorbell/motif";
import type { InvoiceStatus } from "../../shared/types";

const labels: Record<InvoiceStatus, string> = { draft: "Draft", sent: "Sent", paid: "Paid" };

export function StatusBadge({ status, className }: { status: InvoiceStatus; className?: string }) {
  return <Badge className={className}>{labels[status]}</Badge>;
}
