import { Crown, Coins, Zap } from "lucide-react"

const features = [
  {
    title: "Big Wins Await",
    desc: "Win up to £2000 instantly with your first deposit!",
    Icon: Crown,
  },
  {
    title: "Free Spins Galore",
    desc: "145 Free Spins using code IWINSUMMER145.",
    Icon: Coins,
  },
  {
    title: "Instant Action",
    desc: "Deposit, spin, and feel the thrill in seconds.",
    Icon: Zap,
  },
] as const

export default function FeatureCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ title, desc, Icon }) => (
        <article key={title} className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
        </article>
      ))}
    </div>
  )
}
