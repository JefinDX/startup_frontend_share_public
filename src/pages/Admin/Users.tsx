import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import UsersManage from "@/features/Admin/users/UsersManage"

export default function AdminUsersPage() {

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          {/* <CardDescription>Search users across merchants and adjust balances if needed.</CardDescription> */}
        </CardHeader>
        <CardContent className="space-y-4">
          <UsersManage />
        </CardContent>
      </Card>
    </div>
  )
}
