export default function RewardRedeemStatus() {
    return (
        <>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">1,250</p>
                <p className="text-xs text-muted-foreground mt-1">Total Points</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">1,000</p>
                <p className="text-xs text-muted-foreground mt-1">Redeemed Points</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">$100</p>
                <p className="text-xs text-muted-foreground mt-1">Redeemed Value</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">2</p>
                <p className="text-xs text-muted-foreground mt-1">Scans Today</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">5</p>
                <p className="text-xs text-muted-foreground mt-1">Scans This Week</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">13</p>
                <p className="text-xs text-muted-foreground mt-1">Scans This Month</p>
            </div>
        </>
    )
}