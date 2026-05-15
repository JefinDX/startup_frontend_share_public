import { getAuthStatusAdmin } from "@/utils/BackendApi";
import { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";

export const ProtectedRoutesAdmin = () => {
    const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getAuthStatusAdmin()
                if (!data) setIsAdmin(false)
                else setIsAdmin(data.isLoggedin);
            } catch (error) {
                console.error(error);
                return <Navigate replace={true} to="/login" />;
            }
        };
        fetchData();
    }, [])

    if (isAdmin == null) {
        return <>LOADING...</>;
    }

    return isAdmin ? <Outlet /> : <Navigate replace={true} to="/login" />
}