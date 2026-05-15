import { FLAG_from_DB, FRAUD_STATUS } from "../types/flags"

const getAllFraudsQueue = async (flagStatus: FRAUD_STATUS) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/frauds/${flagStatus}`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as FLAG_from_DB[]
        })
}

const updateSpecificFraudStatus = async (fraudId: string, fraudStatus: "open" | "closed" | "deffered") => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/frauds/${fraudId}`,
        {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                fraudStatus
            })
        })
        .then(response => response.json())
        .then(res => {
            return res as any
        })
}

export { getAllFraudsQueue, updateSpecificFraudStatus }