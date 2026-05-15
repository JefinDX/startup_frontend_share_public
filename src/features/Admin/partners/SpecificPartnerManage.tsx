import { useEffect, useState } from "react"
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { EditMerchantModal } from "@/features/Admin/partners/components/edit-merchant-modal"
import PartnerViewDetails from "@/features/Admin/partners/components/partner-view-details";
import useFetchPartnerDetails from "./hooks/useFetchPartnerDetails";

export default function SpecificPartnerManage() {
    const navigate = useNavigate();
    const { mId } = useParams();
    if (!mId) {
        return null;
    }

    const { partnerData, setPartnerData } = useFetchPartnerDetails(mId)
    const [editOpen, setEditOpen] = useState(false)

    if (!partnerData) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">Partner details not found</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>
            </div>

            <PartnerViewDetails
                merchantData={partnerData}
                setEditOpen={setEditOpen}
            />

            <EditMerchantModal
                open={editOpen}
                onOpenChange={setEditOpen}
                merchant={partnerData}
                onSave={(updated) => {
                    setPartnerData(updated)
                    setEditOpen(false)
                }}
            />
        </div>
    )
}
