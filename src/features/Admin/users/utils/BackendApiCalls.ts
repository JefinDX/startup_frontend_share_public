import { User, UserDetails } from "../types/usersTypes"

const getAllUsers = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/users`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as User[]
            // return res
        })
}

const getSpecificUserDetails = async (userId: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/users/` + userId,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as UserDetails
        })
}

export { getAllUsers, getSpecificUserDetails }