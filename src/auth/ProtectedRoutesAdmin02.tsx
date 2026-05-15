import { FC } from "react"
import { getAuthStatusAdmin } from "@/utils/BackendApi";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

// const ProtectedUser: FC<{ children: React.ReactElement }> = ({ children }) => {

export const ProtectedAdmin: FC<{ children: React.ReactElement }> = ({ children }) => {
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

    return isAdmin ? children : <Navigate replace={true} to="/login" />
}