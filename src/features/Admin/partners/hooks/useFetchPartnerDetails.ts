import { useEffect, useState } from "react";
import { MerchantDetail } from "../types/partners";
import { getSpecificPartnerDetails } from "../utils/BackendApiCalls";

export default function useFetchPartnerDetails(partnerId: string) {
    const [partnerData, setPartnerData] = useState<MerchantDetail>()

    useEffect(() => {
        const getData = async () => {
            let response = await getSpecificPartnerDetails(partnerId);
            setPartnerData(response);
        };
        getData();
    }, []);

    return { partnerData, setPartnerData }
}