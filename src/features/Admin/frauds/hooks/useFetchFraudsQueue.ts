import { useEffect, useState } from "react";
import { FLAG_from_DB, FRAUD_STATUS } from "../types/flags";
import { getAllFraudsQueue } from "../utils/BackendApiCalls";

export default function useFetchFraudsQueue(flagStatus: FRAUD_STATUS) {
    const [fraudsQueue, setFraudsQueue] = useState<FLAG_from_DB[]>([])

    useEffect(() => {
        const getData = async () => {
            let response = await getAllFraudsQueue(flagStatus);
            setFraudsQueue(response);
        };
        getData();
    }, []);

    return { fraudsQueue }
}