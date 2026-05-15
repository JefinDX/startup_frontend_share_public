import { MerchantDetail, NewTeamMemberProps } from "../types/partners";

const getAllPartners = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as MerchantDetail[]
        })
}

const getSpecificPartnerDetails = async (partnerId: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/` + partnerId,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as MerchantDetail
        })
}

const addNewPartner = async (storeName: string, keywords: any[]) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/add`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            storeName: storeName,
            receiptKeywords: keywords.map(item => item.value),
        })
    })
        .then(response => response.json())
        .then(res => {
            console.log(res)
            return res
        })
}

const addNewTeamMember = async (partnerId: string, memberDetails: NewTeamMemberProps) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/team`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            partnerId: partnerId,
            memberDetails: memberDetails
        })
    })
        .then(response => response.json())
        .then(res => {
            console.log(res)
            return res
        })
}

const getTeamMemberDetails = async (partnerId: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/${partnerId}/team`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then(response => response.json())
        .then(res => {
            console.log(res)
            return res
        })
}

const getPartnerCustomers = async (partnerId: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/${partnerId}/customers`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then(response => response.json())
        .then(res => {
            console.log(res)
            return res
        })
}

const getPartnerCustomerDetails = async (partnerId: string, customerEmail: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/${partnerId}/customers/${customerEmail}`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then(response => response.json())
        .then(res => {
            // console.log(res)
            return res
        })
}

export {
    getAllPartners, addNewPartner, getSpecificPartnerDetails, addNewTeamMember, getTeamMemberDetails,
    getPartnerCustomers, getPartnerCustomerDetails
} 