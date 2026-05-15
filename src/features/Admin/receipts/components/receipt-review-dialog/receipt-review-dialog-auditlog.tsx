import { Receipt } from "../../types/receipt";

type ReceiptReviewDialogAuditLogProps = { receipt: Receipt; }

export default function ReceiptReviewDialogAuditLog({ receipt }: ReceiptReviewDialogAuditLogProps) {
    return (
        <div className="space-y-3">
            <div className="text-sm font-medium">Audit Log</div>
            <div className="bg-muted p-3 rounded text-sm space-y-2">
                <div className="grid grid-cols-2 gap-2">
                    <div className="text-muted-foreground">Reviewed By</div>
                    <div>{receipt?.auditLog?.reviewedBy}</div>
                    <div className="text-muted-foreground">Reviewed At</div>
                    <div>{receipt?.auditLog?.reviewedAt}</div>
                    <div className="text-muted-foreground">Time to Review</div>
                    <div>{receipt?.auditLog?.timeToReview}</div>
                    <div className="text-muted-foreground">Device</div>
                    <div>{receipt?.auditLog?.device}</div>
                    <div className="text-muted-foreground">IP Address</div>
                    <div className="font-mono">{receipt?.auditLog?.ipAddress}</div>
                    <div className="text-muted-foreground">Remarks</div>
                    <div>{receipt?.auditLog?.remarks}</div>
                </div>
            </div>
        </div>
    )
}