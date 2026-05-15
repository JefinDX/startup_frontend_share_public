import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserDetails } from "../types/usersTypes"
import UserDetailsPartnerStores from "./user-details/user-details-partner-stores";
import UserDetailsOverview from "./user-details/user-details-overview";
import UserDetailsStores from "./user-details/user-details-stores";
import UserDetailsRewards from "./user-details/user-details-rewards";
import UserDetailsTimeline from "./user-details/user-details-timeline";
import UserDetailsOffers from "./user-details/user-details-offers";
import UserDetailsSettings from "./user-details/user-details-settings";

type UserViewdetailsProps = {
    userData: UserDetails;
    // setEditOpen: Dispatch<SetStateAction<boolean>>;
}

export default function UserViewdetails(props: UserViewdetailsProps) {
    const { userData } = props

    return (
        <>
            {/* <Card>
                <CardHeader className="flex flex-row items-start justify-between">
                    <div>
                        <CardTitle className="text-2xl">{userData.store_name}</CardTitle>
                        <CardDescription>{merchantData.address}</CardDescription>
                        <div className="flex gap-2 mt-2">
                            <Badge variant={merchantData.status === "active" ? "default" : "secondary"}>{merchantData.status}</Badge>
                            <Badge variant="outline">{merchantData.plan}</Badge>
                        </div>
                    </div>
                    <Button onClick={() => setEditOpen(true)}>Edit Details</Button>
                </CardHeader>
            </Card> */}

            <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    {/* <TabsTrigger value="stores">Stores</TabsTrigger> */}
                    <TabsTrigger value="rewards">Rewards</TabsTrigger>
                    {/* <TabsTrigger value="timeline">Timeline</TabsTrigger> */}
                    {/* <TabsTrigger value="offers">Offers</TabsTrigger> */}
                    {/* <TabsTrigger value="perStore">Partner Store Details</TabsTrigger> */}
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                    <UserDetailsOverview userData={userData} />
                </TabsContent>
                {/* <TabsContent value="stores">
                    <UserDetailsStores />
                </TabsContent> */}
                <TabsContent value="rewards">
                    <UserDetailsRewards
                        receiptsData={userData.receiptsData}
                        redemptionsData={userData.redemptionsData} />
                </TabsContent>
                {/* <TabsContent value="timeline">
                    <UserDetailsTimeline />
                </TabsContent> */}
                {/* <TabsContent value="offers">
                    <UserDetailsOffers />
                </TabsContent> */}
                {/* <TabsContent value="perStore">
                    <UserDetailsPartnerStores userData={userData} />
                </TabsContent> */}
                <TabsContent value="settings">
                    <UserDetailsSettings userData={userData} />
                </TabsContent>
            </Tabs>
        </>
    )
}