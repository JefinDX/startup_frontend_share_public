import { TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction } from "react";

type ReceiptsReviewTabsProps = {
    showFilters: boolean;
    setShowFilters: Dispatch<SetStateAction<boolean>>;
}

export function ReceiptsReviewTabs({ showFilters, setShowFilters }: ReceiptsReviewTabsProps) {
    return (
        <TabsList>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="auto rejected">Auto Rejected</TabsTrigger>

            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                        />
                    </svg>
                    {showFilters ? "Hide Filters" : "Show Filters"}
                </Button>
            </div>
        </TabsList>
    )
}