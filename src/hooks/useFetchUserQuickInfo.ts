import { useCallback, useEffect, useState } from "react";
import { getUserDetails } from "@/utils/BackendApi";

type UserInfoType = {
    reward_points: number,
    status: string
}

export default function useFetchUserQuickInfo() {
    const [userInfo, setUserInfo] = useState<UserInfoType | null>(null)

    const getData = useCallback(async () => {
        try {
            const data = await getUserDetails()
            setUserInfo(data)
        } catch (error) {
            console.error(error);
        }
    }, []);

    useEffect(() => {
        getData();
    }, []);

    return {
        reward_points: userInfo?.reward_points || 0,
        status: userInfo?.status || "active",
        refetch: getData
    }
}


// import { getUserDetails } from "@/utils/BackendApi";
// import { useCallback, useEffect, useState } from "react";

// export default function useFetchUserDetails() {
//     const [rewardPoints, setRewardPoints] = useState(0);
//     const [isUserActive, setIsUserActive] = useState(true);

//     const getData = useCallback(async () => {
//         try {
//             let data = await getUserDetails()
//             setRewardPoints(data?.reward_points);
//             setIsUserActive(data?.status === "active")
//         } catch (err) {
//             console.error("Failed to fetch user details", err);
//         } finally {
//             // setLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         getData();
//     }, []);

//     return {
//         rewardPoints,
//         setRewardPoints,
//         isUserActive,
//         setIsUserActive,
//         refetch: getData
//     }
// }