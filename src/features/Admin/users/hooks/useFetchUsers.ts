import { useEffect, useState } from "react";
import { getAllUsers } from "../utils/BackendApiCalls";
import { User } from "../types/usersTypes";

export default function useFetchUsers(defVal?: string) {
    const [users, setUsers] = useState<User[]>([])

    useEffect(() => {
        const getData = async () => {
            let response = await getAllUsers();
            setUsers(response);
        };
        getData();
    }, []);

    return { users }
}