import { Button } from "@/components/ui/button"

interface Props {
    onOpenChange: (open: boolean) => void;
    // query: string;
    // setQuery: Dispatch<SetStateAction<string>>;
    // category: string;
    // setCategory: Dispatch<SetStateAction<string>>;
    // sortKey: SortType;
    // setSortKey: React.Dispatch<React.SetStateAction<SortType>>
}

export const HeaderAndControls = (props: Props) => {
    return (<>
        {/* App-bar style header (sticky on mobile) */}
        <div className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-6 md:py-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-pretty text-base font-semibold md:text-lg">Redeemed Rewards</h2>
                    {/* <p className="text-muted-foreground text-xs md:text-sm">Search, filter, and sort your redeemed rewards.</p> */}
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" onClick={() => props.onOpenChange(false)}>
                        Close
                    </Button>
                </div>
            </div>
        </div>
    </>)
}

