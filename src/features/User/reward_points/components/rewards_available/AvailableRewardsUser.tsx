import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserContext } from "@/context/UserContext";
import { RedeemConfirm2 } from "./RedeemConfirm";

type Props = {
    // setCounter: Dispatch<SetStateAction<number>>;
    loyaltyRewards: any[]
}

export default function AvailableRewardsUser({ loyaltyRewards }: Props) {
    const { userInfo } = useUserContext();
    // const { loyaltyRewards } = useFetchLoyaltyRewards();
    // const [showRedeemDialog, setShowRedeemDialog] = useState(false)
    const [selectedReward, setSelectedReward] = useState<any>(null)

    const handleRedeem = (reward: any) => {
        setSelectedReward(reward)
        // setShowRedeemDialog(true)
        // refetch()
    }

    return (
        <>
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg">Available Rewards</CardTitle>
                            <CardDescription>Redeem your points for great rewards</CardDescription>
                        </div>
                        {/* <a href="/rewards"> */}
                        {/* <Button variant="outline" size="sm">
                    View All
                </Button> */}
                        {/* </a> */}
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loyaltyRewards.map((reward, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex-1">
                                <div className="font-medium text-gray-900 dark:text-white">{reward.title}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">{reward.category}</div>
                            </div>
                            <div className="text-right">
                                <div className="font-semibold text-blue-600 dark:text-blue-400">{reward.points} pts</div>
                                {userInfo.reward_points && userInfo.reward_points >= reward.points ? (
                                    <Button onClick={() => {
                                        handleRedeem(reward)
                                    }} size="sm" variant={"default"} className="mt-1 animate-attention-blink">
                                        Redeem
                                    </Button>
                                ) : (
                                    <Button size="sm" variant="secondary" className="mt-1" disabled>
                                        Not Enough Points
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card >
            {selectedReward &&
                <RedeemConfirm2
                    reward={selectedReward}
                    setSelectedReward={setSelectedReward}
                // setCounter={setCounter}
                // updateState={updateRewardPoints}
                />}
        </>

    )
}
