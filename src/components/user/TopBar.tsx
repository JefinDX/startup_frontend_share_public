import { Link, useNavigate } from "react-router-dom"
import { useUserContext } from "@/context/UserContext";
import { ArrowLeft } from "lucide-react";

interface Props {
    isHomePage: boolean
}

export default function TopBar({ isHomePage }: Props) {
    const { userInfo } = useUserContext();
    const navigate = useNavigate();

    // When user data deleted from DB, need to redirect user to login page
    if (userInfo.reward_points === null) navigate("/login")

    return (
        userInfo.reward_points != null &&
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
            <div className="max-w-md mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {
                        isHomePage ? (
                            <>
                                <Link to="/">
                                    <div>
                                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Rewardsgram</h1>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">your everyday rewards partner</p>
                                    </div>
                                </Link>
                                {/* <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 cursor-pointer"> */}
                                <div className="flex items-center gap-2 px-2 py-2 rounded-lg border border-slate-300 cursor-pointer">
                                    <RewardPointsBalance1 rewardPoints={userInfo.reward_points.toLocaleString()} />
                                </div>
                            </>
                        ) :
                            (
                                <>
                                    {/* <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 cursor-pointer">
                                        <Link to="/" className="flex items-center text-gray-600 dark:text-gray-400">
                                            <ArrowLeft className="h-5 w-5 mr-2" />
                                            Back
                                        </Link>
                                    </div> */}

                                    <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 cursor-pointer text-gray-600 dark:text-gray-400">
                                        <ArrowLeft className="h-5 w-5 mr-2" />
                                        Back
                                    </Link>

                                    {/* <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 cursor-pointer"> */}
                                    <div className="flex items-center gap-2 px-2 py-2 ">
                                        <RewardPointsBalance1 rewardPoints={userInfo.reward_points.toLocaleString()} />
                                    </div>
                                </>
                            )
                    }

                    {/* <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 cursor-pointer">
                        <RewardPointsBalance1 rewardPoints={rewardPoints.toLocaleString()} />
                    </div> */}

                    {/* <RewardPointsBalance2 rewardPoints={rewardPoints.toLocaleString()} /> */}

                </div>
            </div>
        </header>
    )
}

function RewardPointsBalance1({ rewardPoints }: { rewardPoints: string }) {
    return (
        /* <div className="text-right" onClick={() => { navigate("/pointsredeem", { replace: false }) }}> */
        <div className="text-right cursor-pointer animate-attention-blink">
            <Link to="/pointsredeem">
                {/* <a href="/pointsredeem"> */}
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer">
                    {rewardPoints.toLocaleString()}
                </div>
                {/* <RewardsPointsBalance /> */}
                <div className="text-xs text-gray-500 dark:text-gray-400">points • tap for details</div>
                {/* </a> */}
            </Link>
        </div>)
}

function RewardPointsBalance2({ rewardPoints }: { rewardPoints: string }) {
    return (
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 cursor-pointer">
            {/* <Zap className="h-5 w-5 text-yellow-400" /> */}
            <span className="text-lg font-bold">{rewardPoints.toLocaleString()} Points</span>
        </div>
    )
}

