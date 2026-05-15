import { UserDetails } from "../../types/usersTypes";
import QuickInfoCardsUserStats from "./ui/quick-info-cards-per-user";
import UserDetailsPartnerStores from "./user-details-partner-stores";

type UserDetailsOverviewProps = {
    userData: UserDetails
}

export default function UserDetailsOverview({ userData }: UserDetailsOverviewProps) {

    return (
        <>
            <QuickInfoCardsUserStats userData={userData} />

            <UserDetailsPartnerStores userPartnerStoreDetails={userData.partnerStoresDetails} />

            {/* IMP - BELOW ELEMENTS NEED TO BE ADDED LATER */}
            {/* <Separator />
            <div className="space-y-2 m-4">
                <div className="font-semibold mb-2">Device Info</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                        <span className="text-muted-foreground">Device Model:</span>
                        {selectedUser.deviceModel}
                    </div>
                    <div>
                        <span className="text-muted-foreground">App Version:</span>
                        {selectedUser.appVersion}
                    </div>
                </div>
            </div>
            <Separator />
            <div className="space-y-2 m-4">
                <div className="font-semibold mb-2">Screens Visited</div>
                <div className="flex flex-wrap gap-2">
                    {selectedUser.screensVisited.map((s) => (
                        <Badge key={s} variant="secondary">
                            {s}
                        </Badge>
                    ))}
                </div>
            </div>
            <Separator />
            <div className="space-y-2 m-4">
                <div className="font-semibold">Behavior Patterns</div>
                <div className="flex flex-wrap gap-2">
                    {selectedUser.behaviorPatterns.discountHunter && (
                        <Badge variant="secondary">Discount Hunter</Badge>
                    )}
                    {selectedUser.behaviorPatterns.highSpender && (
                        <Badge variant="secondary">High Spender</Badge>
                    )}
                    {selectedUser.behaviorPatterns.dealActivated && (
                        <Badge variant="secondary">Deal Activated</Badge>
                    )}
                </div>
            </div> */}
        </>
    )
}