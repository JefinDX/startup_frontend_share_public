import { Receipt } from "../types/receipt"

const ReceiptsData: Receipt[] = [
    {
        _id: "r_1001",
        user_email: "Aanya Kapoor",
        store_name: "Cafe Bloom",
        bill_amount: 540,
        created_at: "2025-10-03",
        review_status: "pending",
        // ocr: { store: "Cafe Bloom", date: "2025-10-03", total: 540 },
        // photos: ["/receipt-photo-1.jpg", "/receipt-photo-2.jpg"],
    },
    {
        _id: "r_1002",
        user_email: "Rohit Patel",
        store_name: "Urban Mart",
        bill_amount: 2999,
        created_at: "2025-10-04",
        review_status: "pending",
        // ocr: { store: "Urban Mart", date: "2025-10-04", total: 2999 },
        // photos: ["/receipt-photo-1.jpg"],
    },
    {
        _id: "r_1003",
        user_email: "Meera Shah",
        store_name: "FitHub",
        bill_amount: 799,
        created_at: "2025-10-05",
        review_status: "approved",
        // ocr: { store: "FitHub", date: "2025-10-05", total: 799 },
        // photos: ["/receipt-photo-1.jpg"],
    },
]

export default ReceiptsData