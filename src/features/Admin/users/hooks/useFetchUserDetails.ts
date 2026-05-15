import { useEffect, useState } from "react";
import { getSpecificUserDetails } from "../utils/BackendApiCalls";
import { UserDetails } from "../types/usersTypes";

export default function useFetchUserDetails(userId: string) {
    const [userData, setUserData] = useState<UserDetails>()

    useEffect(() => {
        const getData = async () => {
            let response = await getSpecificUserDetails(userId);
            setUserData(response);
        };

        getData();
    }, []);

    return { userData, setUserData }
}