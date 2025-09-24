export default function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label="Footer" className="text-sm text-muted-foreground">
          <p>Responsible Gambling: Play smart, have fun!</p>
          <p className="mt-1">Terms: 18+ only, bonus wagering rules apply.</p>
        </nav>
        <p className="mt-6 text-xs text-muted-foreground/80">
          © {new Date().getFullYear()} Casino Landing. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
