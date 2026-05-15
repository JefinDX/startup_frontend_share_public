import RewardPoints from "@/features/User/reward_points/RewardPoints";
import TopBar from "../../../components/user/TopBar";
import { useUserContext } from "@/context/UserContext";
import UserSuspendedMessage from "@/components/user/UserSuspendedMessage";
import LogoutButton from "@/components/ui_custom/LogoutButton";

export default function RewardPointsPage() {
    const { userInfo } = useUserContext();

    return (
        <div className="min-h-dvh bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            <TopBar isHomePage={false} />
            <main className="max-w-md mx-auto px-3 py-3 space-y-3">
                {userInfo.status === "active" ? <RewardPoints /> : <UserSuspendedMessage />}
            </main>
            <div className="max-w-md mx-auto px-3 py-3">
                <LogoutButton />
            </div>
        </div>
    )
}
