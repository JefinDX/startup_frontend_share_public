import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getLoyaltyRewards } from "../utils/BackendApiCalls";

export default function useFetchLoyaltyRewards() {
    const navigate = useNavigate();
    const [loyaltyRewards, setLoyaltyRewards] = useState<any[]>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getLoyaltyRewards()
                setLoyaltyRewards(data)
            } catch (error) {
                navigate("/login")
            }
        };
        fetchData();
    }, []);

    return { loyaltyRewards }
}