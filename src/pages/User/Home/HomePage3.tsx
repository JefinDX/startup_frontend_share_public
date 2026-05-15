
import { useUserContext } from "@/context/UserContext";
import TopBar from "@/components/user/TopBar";
import ScanReceipt from "@/features/User/scan_receipt/ScanReceipt";
import UserSuspendedMessage from "@/components/user/UserSuspendedMessage";
// import LogoutButton from "@/components/ui_custom/LogoutButton";

export default function HomePage() {
    const { userInfo } = useUserContext();

    return (
        <>
            <div className="relative min-h-dvh bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
                <TopBar isHomePage={true} />
                <main className="max-w-md mx-auto px-3 py-3 space-y-2">
                    {/* <TierStatusUser /> */}
                    {userInfo.status === "active" ? <ScanReceipt /> : <UserSuspendedMessage />}
                </main>
                {/* <div className="max-w-md mx-auto px-3 py-3 absolute bottom-0 left-0 right-0">
                    <LogoutButton />
                </div> */}
            </div>
        </>
    )
}
