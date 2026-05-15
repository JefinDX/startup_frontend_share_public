import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRecentReceiptsCurrUser } from "../utils/BackendApiCalls";

export default function useFetchRecentTransactions() {
    const navigate = useNavigate();
    const [userTransactions, setUserTransactions] = useState<any>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getRecentReceiptsCurrUser()
                setUserTransactions(data)
            } catch (error) {
                navigate("/login")
            }
        };
        fetchData();
    }, []);

    return { userTransactions }
}