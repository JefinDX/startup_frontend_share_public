import { IndianRupee } from "lucide-react";

interface Props {
    transaction: {
        store_name: string
        review_status: string
        bill_amount: number
        created_at: Date
        reward_points: number
    }
}

export default function RecentTransactionsEachItem({ transaction }: Props) {
    return (
        <div className="flex items-center justify-between py-2">
            <div>
                <div className="font-medium text-gray-900 dark:text-white">{transaction.store_name || 'Error'}  - {transaction.review_status}</div>
                <div className="flex text-sm text-gray-500 dark:text-gray-400">
                    Amount: <IndianRupee size={15} className="mt-[4px]" />{transaction.bill_amount}
                </div>
                <div className="flex text-sm text-gray-500 dark:text-gray-400">
                    Date:  {new Date(transaction.created_at).toLocaleString()}
                </div>
            </div>
            <div className="text-right">
                {
                    transaction.review_status === "pending" ?
                        (<div className="font-semibold  text-yellow-600">{transaction.reward_points}</div>) :
                        transaction.review_status === "approved" ?
                            (<div className="font-semibold  text-green-600 dark:text-green-400">{transaction.reward_points}</div>) :
                            (<div className="font-semibold  text-red-600">{transaction.reward_points || 0}
                            </div>)
                }
                <div className="text-xs text-gray-500 dark:text-gray-400">points</div>
            </div>
        </div>)
}