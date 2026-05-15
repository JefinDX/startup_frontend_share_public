import { useEffect, useState } from "react";
import { getAllPartnerStoreNames, getReceiptsBasedOnStatus, getReceiptsBasedOnStatusAndPagination } from "../utils/BackendApiCalls";
import { Receipt, ReceiptStatus, PaginationMetaData } from "../types/receipt";

// export default function useFetchReceipts(status: ReceiptStatus) {
export default function useFetchReceipts(status: ReceiptStatus, page: number, limit: number) {
    // console.log("useFetchReceipts triggered")
    const [receipts, setReceipts] = useState<Receipt[]>([])
    const [paginationMetaData, setPaginationMetaData] = useState<PaginationMetaData>({
        page: 0, limit: 0, total: 0, totalPages: 0
    })
    const [allPartnersNames, setPartnersNames] = useState<string[]>([])

    useEffect(() => {
        // console.log("useFetchReceipts useEffect triggered")
        const getData = async () => {
            // console.log("useFetchReceipts useEffect getData triggered")
            // let receipts = getReceiptsBasedOnStatus(status);
            let receipts = getReceiptsBasedOnStatusAndPagination(status, page, limit)
            let allPartnersNames = getAllPartnerStoreNames();
            Promise.all([receipts, allPartnersNames]).then((x) => {
                // console.log("useFetchReceipts useEffect getData Promise.all triggered")
                setReceipts(x[0].data);
                setPaginationMetaData(x[0].pagination)
                setPartnersNames(x[1])
            });
        };
        getData();
    }, [page, limit]);

    return { receipts, paginationMetaData, setReceipts, allPartnersNames }
}