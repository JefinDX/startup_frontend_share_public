import {
    AlertDialog,
    // AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { LogOut } from "lucide-react"
import { useState } from "react"
import { Button } from "../ui/button"
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
    const navigate = useNavigate();
    const [showLogoutDialog, setShowLogoutDialog] = useState(false)

    return (
        <>
            <Button
                variant="destructive"
                className="w-full mt-6 mb-4"
                onClick={() => setShowLogoutDialog(true)}
            >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
            </Button>
            <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog} >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Logout Confirmation</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to logout from your rewards account? You can always login again anytime.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={async () => {
                                try {
                                    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/logout`, {
                                        method: 'POST',
                                        credentials: 'include'
                                    });
                                    if (response.ok) {
                                        navigate("/login", { replace: true });
                                    }
                                } catch (error) {
                                    console.error('Logout failed:', error);
                                }
                            }}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Logout
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog >
        </>
    )
}