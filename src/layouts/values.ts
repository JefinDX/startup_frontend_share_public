export let navigationsAdmin: { href: string; label: string }[] = []

if (import.meta.env.DEV) {
    navigationsAdmin = [
        // { href: "/admin", label: "Dashboard" },
        { href: "/admin", label: "Partners" },
        // { href: "/admin/merchants", label: "Merchants" },
        { href: "/admin/users", label: "Users" },
        { href: "/admin/receipts", label: "Receipts Review" },
        { href: "/admin/fraud", label: "Fraud" },
        { href: "/admin/analytics", label: "Analytics" },
        { href: "/admin/support", label: "Support" },
        { href: "/admin/finance", label: "Finance" },
        { href: "/admin/analyst", label: "Analyst" },
        { href: "/admin/tech", label: "Tech Admin" },
        { href: "/admin/settings", label: "Settings" },
    ]
}

if (import.meta.env.PROD) {
    navigationsAdmin = [
        // { href: "/", label: "Dashboard" },
        { href: "/", label: "Partners" },
        // { href: "/merchants", label: "Merchants" },
        { href: "/users", label: "Users" },
        { href: "/receipts", label: "Receipts Review" },
        { href: "/fraud", label: "Fraud" },
        { href: "/analytics", label: "Analytics" },
        { href: "/support", label: "Support" },
        { href: "/finance", label: "Finance" },
        { href: "/analyst", label: "Analyst" },
        { href: "/tech", label: "Tech Admin" },
        { href: "/settings", label: "Settings" },
    ]
}
