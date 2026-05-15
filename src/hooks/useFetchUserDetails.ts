import { useCallback, useEffect, useState } from "react";
import { UserDataType } from "@/types/types";
import { getUserPointsRelatedDetailsAll } from "@/utils/BackendApi";

export default function useFetchUserDetails() {
    const [userData, setUserData] = useState<UserDataType | null>(null)

    const getData = useCallback(async () => {
        try {
            const data = await getUserPointsRelatedDetailsAll()
            console.log(data);
            setUserData(data)
        } catch (error) {
            console.error(error);
        }
    }, []);

    useEffect(() => {
        getData();
    }, []);

    return {
        userInfo: userData?.userInfo || {
            reward_points: 0,
            reward_points_pending: 0,
            status: "active"
        },
        transactionsPending: userData?.transactionsPending || [],
        transactionsRecent: userData?.transactionsRecent || [],
        rewardsRedeemed: userData?.rewardsRedeemed || [],
        rewardsAvailable: userData?.rewardsAvailable || [],
        refetch: getData
    }
}
