import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
// import { USERS } from "./data/usersData"
import UsersManageTable from "./components/users-manage-table"
import useFetchUsers from "./hooks/useFetchUsers"
import QuickInfoCardsAllUsersStats from "./components/user-details/ui/quick-info-cards-all-users"

export default function UsersManage() {
    const { users } = useFetchUsers()

    const [q, setQ] = useState("")
    const filteredUsers = useMemo(() =>
        users.filter((u) =>
            (u.name + u.email).toLowerCase().includes(q.toLowerCase()))
        , [q, users])

    return (
        <>
            {users.length > 0 && <QuickInfoCardsAllUsersStats allUsers={users} />}

            <Separator />

            <div className="flex items-center gap-2">
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email..." />
                <Button variant="secondary">Export CSV</Button>
            </div>

            <Separator />

            <UsersManageTable
                filteredUsers={filteredUsers}
            />

        </>
    )
}