import TopBarPartner from "@/components/ui_custom/TopBarPartner";
// import RewardRedeemStatus from "@/features/Partner/reward_verification/components/RewardRedeemStatus";
import { RewardVerification } from "@/features/Partner/reward_verification/RewardVerification"

export default function PartnerHomePage() {
    return (
        <div className="min-h-dvh bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            <TopBarPartner />
            <main className="max-w-md mx-auto px-4 py-6">
                <RewardVerification />
                {/* <div className="mt-6 grid grid-cols-3 gap-4">
                    <RewardRedeemStatus />
                </div> */}
            </main>
        </div>
    )
}