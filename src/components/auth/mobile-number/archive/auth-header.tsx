export function AuthHeader() {
  return (
    <header className="bg-white dark:bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">★</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground">RewardsHub</h1>
        </div>
        <p className="text-sm text-muted-foreground hidden md:block">Earn. Redeem. Enjoy.</p>
      </div>
    </header>
  )
}
