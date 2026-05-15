import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllReceiptsCurrUser } from "../utils/BackendApiCalls";

export default function useRecentTransactions() {
    const navigate = useNavigate();
    const [query, setQuery] = React.useState("")
    const [category, setCategory] = React.useState<string>("all")
    const [sortKey, setSortKey] = React.useState<
        "date_desc" | "date_asc" | "points_desc" | "points_asc" | "title_asc" | "title_desc"
    >("date_desc")
    const [recentTransactions, setRecentTransactions] = useState<any>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getAllReceiptsCurrUser()
                setRecentTransactions(data)
            } catch (error) {
                navigate("/login")
            }
        };
        fetchData();
    }, []);

    const categories = React.useMemo(() => {
        const set = new Set<string>(recentTransactions.map((r: { category: any }) => r.category))
        return ["all", ...Array.from(set)]
    }, [recentTransactions])

    const filteredSorted = React.useMemo(() => {
        const q = query.trim().toLowerCase()
        let list = recentTransactions.filter((r: any) => {
            const matchesQuery = !q || r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
            const matchesCategory = category === "all" || r.category === category
            return matchesQuery && matchesCategory
        })
        list = list.sort((a: any, b: any) => {
            switch (sortKey) {
                case "date_desc":
                    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                case "date_asc":
                    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
                case "points_desc":
                    return b.points_spent - a.points_spent
                case "points_asc":
                    return a.points_spent - b.points_spent
                case "title_asc":
                    return a.title.localeCompare(b.title)
                case "title_desc":
                    return b.title.localeCompare(a.title)
            }
        })
        return list
    }, [recentTransactions, query, category, sortKey])

    return { recentTransactions }
}