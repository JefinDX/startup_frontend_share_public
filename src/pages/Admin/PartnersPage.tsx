import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import PartnersManage from "@/features/Admin/partners/PartnersManage"

export default function AdminPartnersPage() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Partners</CardTitle>
          {/* <CardDescription>Approve new sign-ups, manage plans and status, and view summaries.</CardDescription> */}
        </CardHeader>
        <CardContent className="space-y-4">
          <PartnersManage />
        </CardContent>
      </Card>
    </div>
  )
}
