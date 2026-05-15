import { Link } from "react-router-dom"

export default function TopBarPartner() {
    return (
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
            <div className="max-w-md mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/">
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Rewardsgram</h1>
                            {/* <p className="text-sm text-gray-600 dark:text-gray-400">Your everyday loyalty partner</p> */}
                        </div>
                    </Link>

                    {/* <div className="text-right" onClick={() => { navigate("/pointsredeem", { replace: false }) }}> */}
                    {/* <div className="text-right cursor-pointer">
                        <Link to="/pointsredeem">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer">
                                {rewardPoints.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">points • tap for details</div>
                        </Link>
                    </div> */}
                </div>
            </div>
        </header>
    )
}
