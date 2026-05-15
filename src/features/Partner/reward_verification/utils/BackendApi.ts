const getRewardVerificationDetails = async (qrValue: string) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/rewards/verify`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            qrValue
        })
    });
    return response.json();
}

export {
    getRewardVerificationDetails
}