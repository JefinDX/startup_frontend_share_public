import React from "react"
import { Button } from "../ui/button"

interface Props {
    currentPage: number
    totalPages: number
    filteredSorted: any[]
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

export const PaginationControls = (props: Props) => {
    return (
        <div className="border-t border-border px-4 py-3 md:px-6 md:py-4">
            <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground md:text-sm">
                    Page {props.currentPage} of {props.totalPages} ({props.filteredSorted.length} total)
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => props.setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={props.currentPage === 1}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => props.setCurrentPage((p) => Math.min(props.totalPages, p + 1))}
                        disabled={props.currentPage === props.totalPages}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    )
}