import { useUserContext } from "@/context/UserContext";
import AvailableRewardsUser from "./components/rewards_available/AvailableRewardsUser";
import RecentTransactions from "./components/transactions_recent/RecentTransactions";
import RewardPointStatsUser from "./components/RewardPointStatsUser";

export default function RewardPoints() {
    const { userInfo, rewardsRedeemed, transactionsPending,
        rewardsAvailable, transactionsRecent } = useUserContext();

    return (
        <>
            <RewardPointStatsUser
                pointsPending={userInfo.reward_points_pending}
                redeemedRewards={rewardsRedeemed}
                pendingTransactions={transactionsPending}
            />
            <AvailableRewardsUser
                // setCounter={setCounter}
                loyaltyRewards={rewardsAvailable}
            />
            <RecentTransactions
                userTransactions={transactionsRecent}
            />
        </>
    )
}
