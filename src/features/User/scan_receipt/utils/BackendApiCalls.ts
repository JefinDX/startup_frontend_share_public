export async function uploadReceiptAPI(body: any): Promise<any> {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/users/receipts/upload`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

