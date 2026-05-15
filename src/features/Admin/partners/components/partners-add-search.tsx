import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import AddNewMerchantForm from "@/features/Admin/partners/components/add-merchant-form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import DialogCloseButton_custom from "@/components/ui_custom/DialogCloseButton"

type Props = {
    query: string;
    setQuery: Dispatch<SetStateAction<string>>;
    refetch: () => void;
}

export default function PartnersAddSearch(props: Props) {
    const { query, setQuery, refetch } = props
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            refetch();
        }
    }, [isOpen, refetch]);

    return (
        <div className="flex items-center gap-2">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search merchants..." />
            <Button variant="secondary">Export CSV</Button>
            {/* <Dialog> */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <Button>+ Add Partner</Button>
                </DialogTrigger>
                <DialogContent className="space-y-4 max-w-5xl h-[95dvh] overflow-auto block [&>button:last-child]:hidden">
                    <DialogHeader>
                        <DialogTitle>Add New Partner
                            <DialogCloseButton_custom />
                        </DialogTitle>
                    </DialogHeader>

                    {/* <div className="grid gap-4 md:grid-cols-2 p-2">
                        <div className="space-y-4">
                        </div>
                    </div> */}

                    <AddNewMerchantForm setIsOpen={setIsOpen} />

                </DialogContent>
            </Dialog>
        </div>
    )
}