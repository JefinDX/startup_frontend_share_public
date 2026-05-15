import { MerchantSummary } from "@/features/Admin/partners/components/merchant-summary"
import { MerchantUsers } from "@/features/Admin/partners/components/merchant-users"
import { MerchantRoles } from "@/features/Admin/partners/components/merchant-roles"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction } from "react"
import { MerchantDetail } from "../types/partners"

type PartnerViewDetailsProps = {
    merchantData: MerchantDetail;
    setEditOpen: Dispatch<SetStateAction<boolean>>;
}

export default function PartnerViewDetails(props: PartnerViewDetailsProps) {
    const { merchantData, setEditOpen } = props

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-start justify-between">
                    <div>
                        <CardTitle className="text-2xl">{merchantData.store_name}</CardTitle>
                        {/* <CardDescription>{merchantData.address}</CardDescription> */}
                        {/* <div className="flex gap-2 mt-2">
                            <Badge variant={merchantData.status === "active" ? "default" : "secondary"}>{merchantData.status}</Badge>
                            <Badge variant="outline">{merchantData.plan}</Badge>
                        </div> */}
                    </div>
                    <Button onClick={() => setEditOpen(true)}>Edit Details</Button>
                </CardHeader>
            </Card>

            <Tabs defaultValue="summary" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="users">Users & Receipts</TabsTrigger>
                    <TabsTrigger value="roles">Roles</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>

                <TabsContent value="summary">
                    <MerchantSummary merchant={merchantData} />
                </TabsContent>

                <TabsContent value="users">
                    {/* <MerchantUsers merchantId={merchantData._id} merchantName={merchantData.store_name} /> */}
                    <MerchantUsers partnerId={merchantData._id} />
                    {/* <MerchantUsers partnerName={merchantData.store_name} /> */}
                </TabsContent>

                <TabsContent value="roles">
                    {/* <MerchantRoles merchantId={merchantData._id} /> */}
                    <MerchantRoles partnerId={merchantData._id} teamMembers={merchantData.team_members} />
                </TabsContent>

                <TabsContent value="settings">
                    <Card>
                        <CardHeader>
                            <CardTitle>Settings</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Additional settings coming soon</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </>
    )
}