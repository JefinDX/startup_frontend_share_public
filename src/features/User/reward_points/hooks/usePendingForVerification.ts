import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPendingReceiptsCurrUser } from "../utils/BackendApiCalls";

export default function usePendingForVerification() {
    const navigate = useNavigate();
    const [pendingTransactions, setPendingTransactions] = useState<any>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getPendingReceiptsCurrUser()
                setPendingTransactions(data)
            } catch (error) {
                navigate("/login")
            }
        };
        fetchData();
    }, []);

    return { pendingTransactions }
}