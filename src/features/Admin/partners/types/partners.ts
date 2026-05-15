// type Merchant = {
//     id: string
//     name: string
//     plan: "Free" | "Pro" | "Enterprise"
//     status: "pending" | "active" | "suspended"
//     users: number
//     pointsIssued: number
// }

type Merchant = {
    _id: string
    store_name: string
    // plan: "Free" | "Pro" | "Enterprise"
    users_count: number
    points_issued: number
    points_redeemed: number
    transactions_count: number
    status: "pending" | "active" | "suspended"
}

// type MerchantDetail = {
//     id: string,
//     name: string
//     email: string
//     phone: string
//     address: string
//     plan: "Free" | "Pro" | "Enterprise"
//     status: "pending" | "active" | "suspended"
//     users: number
//     pointsIssued: number
//     totalTransactions: number
//     contactPerson: string
// }

type MerchantDetail = {
    _id: string
    store_name: string
    // plan: "Free" | "Pro" | "Enterprise"
    users_count: number
    points_issued: number
    points_redeemed: number
    transactions_count: number
    status: "pending" | "active" | "suspended"
    // _id: string
    // store_name: string
    // email: string
    // phone: string
    // address: string
    // plan: "Free" | "Pro" | "Enterprise"
    // status: "pending" | "active" | "suspended"
    // users_count: number
    // points_issued: number
    // transactions_count: number
    team_members: Employee[]
    // totalTransactions: number
    // contactPerson: string
}

interface MerchantFormData {
    storeName: string
    businessType: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
    contactPerson: string
    website?: string
}

interface ReceiptKeywordField {
    id: string
    value: string
}

type EmployeeRole = "manager" | "cashier" | "inventory" | "support"

type Employee = {
    _id: string
    staff_name: string
    staff_email: string
    staff_role: EmployeeRole
    created_at: string
    status: "active" | "inactive"
}

interface MerchantRolesProps {
    // merchantId: string
    partnerId: string
    teamMembers: Employee[]
}

type NewTeamMemberProps = {
    name: string
    email: string
    role: EmployeeRole
}

type Customer = {
    _id: string
    name?: string
    user_email: string
    receipts_count: number
    points_earned: number
    last_receipt_at: string
    status?: "active" | "inactive"
}

type Receipt = {
    id: string
    date: string
    amount: number
    pointsEarned: number
    itemCount: number
}

export type UserReceipt = {
    _id: string,
    review_status: "pending" | "approved" | "rejected" | "auto rejected",
    bill_amount: number
    reward_points: number
    created_at: Date
    reviewed_at: Date
}

export type {
    Merchant, MerchantDetail, MerchantFormData, ReceiptKeywordField, Employee, EmployeeRole,
    MerchantRolesProps, NewTeamMemberProps, Receipt, Customer
}