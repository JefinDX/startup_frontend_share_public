import { Receipt } from "../../types/receipt"

type ReceiptSummaryProps = {
    receipt: Receipt
}

export default function ReceiptSummary({ receipt }: ReceiptSummaryProps) {
    return (
        <>
            <div className="text-sm font-medium">Receipt Summary</div>
            <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-muted-foreground">Store</div>
                <div>{receipt.store_name}</div>
                <div className="text-muted-foreground">Uploaded</div>
                <div>{new Date(receipt.created_at).toLocaleString()}</div>
                <div className="text-muted-foreground">Total</div>
                <div>{receipt.bill_amount}</div>
                <div className="text-muted-foreground">Points</div>
                <div>{receipt.reward_points}</div>
            </div>
        </>
    )
}