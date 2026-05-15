import { UserRewardRedemptionsType } from "@/types/types"
import React from "react"

export default function useRewardsRedeemed(rewards: UserRewardRedemptionsType[]) {
    const [showQR, setShowQR] = React.useState("")
    // const [query, setQuery] = React.useState("")
    // const [category, setCategory] = React.useState<string>("all")
    // const [sortKey, setSortKey] = React.useState<
    //     "date_desc" | "date_asc" | "points_desc" | "points_asc" | "title_asc" | "title_desc"
    // >("date_desc")

    const filteredSorted = React.useMemo(() => {
        // const q = query.trim().toLowerCase()

        // rewards = rewards.sort(({ claimed_at: a }, { claimed_at: b }) => (a === null) - (b === null) || a - b);
        rewards.sort((a, b) => {
            if (a.claimed_at === null && b.claimed_at === null) return 0;
            if (a.claimed_at === null) return -1;
            if (b.claimed_at === null) return 1;

            // return a.claimed_at.getTime() - b.claimed_at.getTime();
            return 1
        });

        return rewards

        // let list = rewards.filter((r: any) => {
        //     const matchesQuery = !q || r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
        //     const matchesCategory = category === "all" || r.category === category
        //     return matchesQuery && matchesCategory
        // })

        // Below sort is needed. commented for time being.
        // list = list.sort((a: any, b: any) => {
        //     switch (sortKey) {
        //         case "date_desc":
        //             return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        //         case "date_asc":
        //             return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        //         case "points_desc":
        //             return b.points_spent - a.points_spent
        //         case "points_asc":
        //             return a.points_spent - b.points_spent
        //         case "title_asc":
        //             return a.title.localeCompare(b.title)
        //         case "title_desc":
        //             return b.title.localeCompare(a.title)
        //     }
        // })

        // return list
    }, [rewards])
    // }, [rewards, query, category, sortKey])

    return { filteredSorted, showQR, setShowQR }
}