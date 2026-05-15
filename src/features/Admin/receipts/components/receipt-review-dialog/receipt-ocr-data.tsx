import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import useFetchReceiptOCR from "../../hooks/useFetchReceiptOCR";

type ReceiptOCRDataProps = {
    // receiptId: string;
    uniqueName: string;
}

export default function ReceiptOCRData({ uniqueName }: ReceiptOCRDataProps) {
    uniqueName = uniqueName.split('/').pop() as string;
    const { receiptOCR } = useFetchReceiptOCR(uniqueName)

    return (
        // <Collapsible className="w-[350px] space-y-2">
        <Collapsible className="min-w-full space-y-2">
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md bg-muted px-4 py-2 font-medium [&[data-state=open]>svg]:rotate-180">
                RECEIPT OCR DATA
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform duration-200"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2">
                <div className="rounded-md border px-4 py-3 text-sm max-h-40 overflow-auto">
                    {receiptOCR}
                </div>
            </CollapsibleContent>
        </Collapsible>
    )
}