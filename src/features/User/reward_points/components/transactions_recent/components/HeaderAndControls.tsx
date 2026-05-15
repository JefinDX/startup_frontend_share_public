import { Button } from "@/components/ui/button"

interface Props {
    onOpenChange: (open: boolean) => void;
}

export const HeaderAndControls = (props: Props) => {
    return (<>
        {/* App-bar style header (sticky on mobile) */}
        <div className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-6 md:py-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-pretty text-base font-semibold md:text-lg">Transaction History</h2>
                    {/* <p className="text-muted-foreground text-xs md:text-sm">Search, filter, and sort your recent transactions.</p> */}
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" onClick={() => props.onOpenChange(false)}>
                        Close
                    </Button>
                </div>
            </div>

            {/* IMP -- below need to properly implement later */}
            {/* Controls */}
            {/* <div className="mt-3 grid grid-cols-1 gap-2 md:mt-4 md:grid-cols-3 md:items-end">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="search">Search</Label>
                        <Input
                            id="search"
                            placeholder="Search by title or category"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label>Category</Label>
                        <Select value={category} onValueChange={setCategory}>
                            <SelectTrigger>
                                <SelectValue placeholder="All categories" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((c, i) => (
                                    <SelectItem key={i} value={c}>
                                        {c === "all" ? "All categories" : c}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label>Sort</Label>
                        <Select value={sortKey} onValueChange={(v) => setSortKey(v as any)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="date_desc">Date redeemed (newest)</SelectItem>
                                <SelectItem value="date_asc">Date redeemed (oldest)</SelectItem>
                                <SelectItem value="points_desc">Points (high → low)</SelectItem>
                                <SelectItem value="points_asc">Points (low → high)</SelectItem>
                                <SelectItem value="title_asc">Title (A → Z)</SelectItem>
                                <SelectItem value="title_desc">Title (Z → A)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div> */}
        </div>
    </>)
}

