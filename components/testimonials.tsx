export default function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <blockquote className="rounded-lg border border-border bg-card p-5">
        <p className="text-pretty">“I hit the jackpot in my first hour! This is insane!”</p>
        <footer className="mt-2 text-sm text-muted-foreground">— 5-star review</footer>
      </blockquote>
      <blockquote className="rounded-lg border border-border bg-card p-5">
        <p className="text-pretty">“The bonus and free spins made my day. Totally addictive!”</p>
        <footer className="mt-2 text-sm text-muted-foreground">— Verified player</footer>
      </blockquote>
    </div>
  )
}
