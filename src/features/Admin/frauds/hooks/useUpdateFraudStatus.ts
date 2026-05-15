import { updateSpecificFraudStatus } from "../utils/BackendApiCalls";

export default function useUpdateFraudStatus() {
    async function updateFraudStatus(fraudId: string, fraudStatus: "open" | "closed" | "deffered") {
        const response = await updateSpecificFraudStatus(fraudId, fraudStatus)
        console.log(response)
    }

    return { updateFraudStatus }
}