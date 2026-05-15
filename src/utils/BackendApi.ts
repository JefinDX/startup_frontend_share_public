const getAuthStatus = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/authstatus`, {
        method: "GET",
        credentials: "include"
    });
    if (response.status === 401) {
        return null;
    } else {
        return response.json();
    }
}

const getPartnerLoginStatus = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/partnerauth`, {
        method: "GET",
        credentials: "include"
    });
    if (response.status === 401) {
        return null;
    } else {
        return response.json();
    }
}

const getAuthStatusAdmin = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/adminauth`, {
        method: "GET",
        credentials: "include"
    });
    if (response.status === 401) {
        return null;
    } else {
        return response.json();
    }
}

const getUserDetails = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/users/current-user/details`, {
        method: "GET",
        credentials: "include"
    });
    return response.json();
    // return await response.json();
};

const getUserPointsRelatedDetailsAll = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/users/current-user/alldetails`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res
        })
}

export {
    getAuthStatus,
    getUserDetails,
    getUserPointsRelatedDetailsAll,
    getPartnerLoginStatus,
    getAuthStatusAdmin
}