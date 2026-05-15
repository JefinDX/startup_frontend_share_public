import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPointsPendingCurrentUser, getRedeemedRewardsCurrentUser } from "../utils/BackendApiCalls";

export default function useFetchPointsData() {
    const navigate = useNavigate();
    const [pointsPending, setPointsPending] = useState(0)
    const [redeemedRewards, setRedeemedRewards] = useState<any>([])
    const [counter, setCounter] = useState(0)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [points, rewards] = await Promise.all([
                    getPointsPendingCurrentUser(),
                    getRedeemedRewardsCurrentUser()
                ]);
                setPointsPending(points)
                setRedeemedRewards(rewards)
            } catch (error) {
                navigate("/login")
            }
        };
        fetchData();
    }, [counter]);

    return {
        pointsPending, redeemedRewards, setCounter
    }
}