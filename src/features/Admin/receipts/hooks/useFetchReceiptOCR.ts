import { useEffect, useState } from "react";
import { getReceiptsOCR } from "../utils/BackendApiCalls";

export default function useFetchReceiptOCR(uniqueName: string) {
    const [receiptOCR, setReceiptOCR] = useState("")

    useEffect(() => {
        const getData = async () => {
            let data = await getReceiptsOCR(uniqueName);
            setReceiptOCR(data.ocr_text);
        };
        getData();
    }, []);

    return { receiptOCR }
}