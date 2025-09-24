import { UserPlus, Wallet, Gift, Play } from "lucide-react"

const steps = [
  {
    title: "Sign Up",
    desc: "Your adventure begins in seconds.",
    Icon: UserPlus,
  },
  {
    title: "Deposit €20+",
    desc: "Unlock massive bonus instantly.",
    Icon: Wallet,
  },
  {
    title: "Enter Code",
    desc: "Use IWINSUMMER145 to claim 145 Free Spins.",
    Icon: Gift,
  },
  {
    title: "Play & Win Big",
    desc: "Slots, Roulette, Blackjack — the casino is yours.",
    Icon: Play,
  },
] as const

export default function HowItWorks() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, desc, Icon }, i) => (
        <li
          key={title}
          className="group rounded-lg border border-border bg-card p-5 transition-colors hover:bg-accent/60"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold opacity-70">Step {i + 1}</span>
          </div>
          <h3 className="mt-3 text-base font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
        </li>
      ))}
    </ol>
  )
}
