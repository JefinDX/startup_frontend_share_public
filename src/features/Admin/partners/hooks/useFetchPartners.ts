import { useCallback, useEffect, useState } from "react";
import { MerchantDetail } from "../types/partners";
import { getAllPartners } from "../utils/BackendApiCalls";

export default function useFetchPartners() {
    const [partners, setPartners] = useState<MerchantDetail[]>([])

    const getData = useCallback(async () => {
        let response = await getAllPartners();
        setPartners(response);
    }, []);

    useEffect(() => {

        getData();
    }, []);

    return { partners, refetch: getData }
}
