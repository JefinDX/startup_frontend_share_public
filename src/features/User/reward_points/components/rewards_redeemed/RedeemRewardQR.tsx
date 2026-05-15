// import QRCodeGenerator from "@/components/QRCodeGenerator";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { useUserContext } from "@/context/UserContext";
import { QRCodeSVG } from "qrcode.react";
import { Dispatch, SetStateAction } from "react";

type RedeemRewardQRProps = {
    setShowQR: Dispatch<SetStateAction<string>>;
    qrValue: string;
}

export default function RedeemRewardQR({ setShowQR, qrValue }: RedeemRewardQRProps) {
    const { refetch } = useUserContext();

    return (
        // <AlertDialog open={true} onOpenChange={setShowQR}>
        <AlertDialog open={true}>
            {/* <AlertDialogTrigger asChild>
                <Button size="sm" className="mt-1">
                    Redeem
                </Button>
            </AlertDialogTrigger> */}
            <AlertDialogContent className="max-w-sm justify-center">
                <AlertDialogHeader>
                    <AlertDialogTitle>Show this QR at store</AlertDialogTitle>
                    <AlertDialogDescription>
                        {/* Redeem <b>{reward.points} points</b> for <b>{reward.title}</b>. This action cannot be undone. */}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                {/* <QRCodeGenerator /> */}
                <QRCodeSVG value={qrValue} size={256} level="H" marginSize={4} fgColor="#000000" bgColor="#ffffff" />
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => { refetch(); setShowQR("") }}>
                        Close
                    </AlertDialogCancel>
                    {/* <AlertDialogAction
                        onClick={() => {
                            redeemReward(reward._id)
                            // setShowRedeemConfirm(false)
                            setSuccessOpen(true)
                        }}
                    >
                        Confirm
                    </AlertDialogAction> */}
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}