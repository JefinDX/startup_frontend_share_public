import { useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import useFetchUserDetails from "./hooks/useFetchUserDetails";
import UserViewdetails from './components/user-view-details';

export default function SpecificUserManage() {
    const navigate = useNavigate();
    const { uId } = useParams();
    if (!uId) {
        return null;
    }

    const { userData } = useFetchUserDetails(uId)

    // const [editOpen, setEditOpen] = useState(false)

    if (!userData) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">User details not found</p>
            </div>
        )
    }
    console.log(userData)

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>
            </div>

            <UserViewdetails userData={userData} />

        </div>
    )
}
