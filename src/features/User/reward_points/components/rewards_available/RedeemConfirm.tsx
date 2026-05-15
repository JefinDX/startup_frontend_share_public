import { Dispatch, SetStateAction, useState } from "react";
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { StatusDialog } from "../../../../../components/ui_custom/StatusDialogue";
import { redeemRewardAPI } from "../../utils/BackendApiCalls";
import { useUserContext } from "@/context/UserContext";

type RedeemConfirm2Props = {
    reward: { _id: string, points: number, title: string };
    setSelectedReward: Dispatch<SetStateAction<any>>;
    // setCounter: Dispatch<SetStateAction<number>>;
    // updateState: (pointsToAdd: number) => void;
}

export function RedeemConfirm2({ reward, setSelectedReward }: RedeemConfirm2Props) {
    const { refetch } = useUserContext();
    const [showRedeemConfirm, setShowRedeemConfirm] = useState(true)
    const [successOpen, setSuccessOpen] = useState(false)

    const redeemReward = async (rewardId: string) => {
        const res = await redeemRewardAPI(rewardId)
        console.log(res)
        setSuccessOpen(true)
        refetch()
        // setCounter((prev) => prev + 1)
        // updateState(-res.pointsDeducted || 0)
    }

    return (
        <>
            {/* <AlertDialog open={showRedeemConfirm} onOpenChange={setShowRedeemDialog}> */}
            <AlertDialog open={showRedeemConfirm} onOpenChange={setShowRedeemConfirm}>
                {/* <AlertDialogTrigger asChild>
                <Button size="sm" className="mt-1">
                    Redeem
                </Button>
            </AlertDialogTrigger> */}
                <AlertDialogContent className="max-w-sm">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirm Redemption</AlertDialogTitle>
                        <AlertDialogDescription>
                            Redeem <b>{reward.points} points</b> for <b>{reward.title}</b>. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel
                            onClick={() => {
                                setSelectedReward(null)
                            }}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                redeemReward(reward._id)
                                // setShowRedeemConfirm(false)
                                setSuccessOpen(true)
                            }}
                        >
                            Confirm
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <StatusDialog
                variant="success"
                title="Success"
                description="Your action completed successfully."
                open={successOpen}
                // onOpenChange={setSuccessOpen}
                onOpenChange={setSelectedReward}
            />
        </>
    )
}

type RedeemConfirmProps = {
    reward: { _id: string, points: number, title: string };
    setShowRedeemDialog: Dispatch<SetStateAction<boolean>>;
}

export function RedeemConfirm({ reward, setShowRedeemDialog }: RedeemConfirmProps) {
    const [showRedeemConfirm, setShowRedeemConfirm] = useState(true)
    const [successOpen, setSuccessOpen] = useState(false)

    const redeemReward = async (rewardId: string) => {
        const res = await redeemRewardAPI(rewardId)
        console.log(res)
        setSuccessOpen(true)
    }

    return (
        <>
            {/* <AlertDialog open={showRedeemConfirm} onOpenChange={setShowRedeemDialog}> */}
            <AlertDialog open={showRedeemConfirm} onOpenChange={setShowRedeemConfirm}>
                {/* <AlertDialogTrigger asChild>
                <Button size="sm" className="mt-1">
                    Redeem
                </Button>
            </AlertDialogTrigger> */}
                <AlertDialogContent className="max-w-sm">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirm Redemption</AlertDialogTitle>
                        <AlertDialogDescription>
                            Redeem <b>{reward.points} points</b> for <b>{reward.title}</b>. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel
                            onClick={() => {
                                setShowRedeemDialog(false)
                            }}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                redeemReward(reward._id)
                                // setShowRedeemConfirm(false)
                                setSuccessOpen(true)
                            }}
                        >
                            Confirm
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <StatusDialog
                variant="success"
                title="Success"
                description="Your action completed successfully."
                open={successOpen}
                // onOpenChange={setSuccessOpen}
                onOpenChange={setShowRedeemDialog}
            />
        </>
    )
}

function RedeemResponse() {
    const [successOpen, setSuccessOpen] = useState(false)
    const [errorOpen, setErrorOpen] = useState(false)
    return (
        <>
            {/* Success dialog */}
            <div id="success-dialog">
                <StatusDialog
                    variant="success"
                    title="Success"
                    description="Your action completed successfully."
                    open={successOpen}
                    onOpenChange={setSuccessOpen}
                />
            </div>

            {/* Error dialog */}
            <div id="error-dialog">
                <StatusDialog
                    variant="error"
                    title="Something went wrong"
                    description="We couldn’t complete your request. Please try again."
                    open={errorOpen}
                    onOpenChange={setErrorOpen}
                />
            </div>
        </>
    )
}