const getPointsPendingCurrentUser = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/users/current-user/pointspending`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res.reward_points_pending as number
            // setPointsPending(res.reward_points_pending)
        }).catch((err) => {
            return err
        })
}

const getRedeemedRewardsCurrentUser = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/rewards/myrewards`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res
            // setRedeemedRewards(res)
        }).catch((err) => {
            return err
        })
}

const getRecentReceiptsCurrUser = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/users/receipts/myrecent`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" }
    })
        .then(response => response.json())
        .then(res => {
            return res as any[]
        })
}

const getPendingReceiptsCurrUser = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/users/receipts/mypending`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" }
    })
        .then(response => response.json())
        .then(res => {
            return res as any[]
        })
}

const getAllReceiptsCurrUser = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/users/receipts/myall`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" }
    })
        .then(response => response.json())
        .then(res => {
            return res as any[]
        })
}

const redeemRewardAPI = async (rewardId: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/rewards/redeem`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            rewardId
        })
    })
        .then(response => response.json())
        .then(res => {
            return res
        })
}

const getLoyaltyRewards = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/rewards`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res
        })
}

export {
    getPointsPendingCurrentUser,
    getRedeemedRewardsCurrentUser,
    getRecentReceiptsCurrUser,
    getPendingReceiptsCurrUser,
    getAllReceiptsCurrUser,
    redeemRewardAPI,
    getLoyaltyRewards
}
