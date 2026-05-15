import { UserDetails } from "../../types/usersTypes";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type UserDetailsSettingsProps = {
    userData: UserDetails
}

export default function UserDetailsSettings({ userData }: UserDetailsSettingsProps) {
    const [isStatusActive, setIsStatusActive] = useState(userData.status === "active")
    const [isAnyChange, setIsAnyChange] = useState(false)

    const updateUserStatus = async (status: "active" | "suspend") => {
        fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/users`,
            {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: userData._id,
                    status
                })
            })
            .then(response => response.json())
            .then(res => {
                // return res
                console.log(res)
                alert("status updated")
            })
    }


    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Configurations</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Switch defaultChecked={isStatusActive} onCheckedChange={(v) => {
                            setIsStatusActive(v);
                            isAnyChange || setIsAnyChange(true);
                        }} />
                        <span className="text-sm text-muted-foreground">User Status is : {isStatusActive ? "ACTIVE" : "SUSPEND"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="secondary" onClick={() => { }} disabled={!isAnyChange}>
                            Reset All Changes
                        </Button>
                        <Button onClick={() => { updateUserStatus(isStatusActive ? "active" : "suspend") }} disabled={!isAnyChange}>
                            Save Changes
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}