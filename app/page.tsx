"use client"  // <- MUST be at the top

import Hero from "@/components/hero"
import FeatureCards from "@/components/feature-cards"
import HowItWorks from "@/components/how-it-works"
import Testimonials from "@/components/testimonials"
import SiteFooter from "@/components/site-footer"
import CTAButton from "@/components/cta-button"
import { useId, useState } from "react"

export default function Page() {
  return (
    <main>
      <header className="sr-only">
        <h1>Casino Landing Page</h1>
      </header>

      <Hero />

      <section aria-labelledby="why-us" className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 id="why-us" className="text-pretty text-2xl md:text-3xl font-semibold">
            Why Play With Us
          </h2>
          <p className="mt-2 text-muted-foreground">
            Big wins, free spins, and instant action — your winning streak starts now.
          </p>
          <div className="mt-8">
            <FeatureCards />
          </div>
        </div>
      </section>

      <section aria-labelledby="how-it-works" className="px-4 py-12 md:py-16 bg-card/60">
        <div className="mx-auto max-w-6xl">
          <h2 id="how-it-works" className="text-pretty text-2xl md:text-3xl font-semibold">
            How it works
          </h2>
          <p className="mt-2 text-muted-foreground">Sign up, deposit, enter your bonus code, then play and win big.</p>
          <div className="mt-8">
            <HowItWorks />
          </div>
        </div>
      </section>

      <section aria-labelledby="signup" id="signup" className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-6 md:p-8">
          <h2 id="signup" className="text-pretty text-2xl md:text-3xl font-semibold">
            Your Lucky Spin Awaits — Don’t Miss Out!
          </h2>
          <p className="mt-2 text-muted-foreground">
            Deposit just €20 and unlock the ultimate casino adventure. Add code <strong>IWINSUMMER145</strong> for 145 Free Spins.
          </p>

          <SignupForm />
        </div>
      </section>

      <section aria-labelledby="testimonials" className="px-4 py-12 md:py-16 bg-card/60">
        <div className="mx-auto max-w-6xl">
          <h2 id="testimonials" className="text-pretty text-2xl md:text-3xl font-semibold">
            Players are buzzing
          </h2>
          <p className="mt-2 text-muted-foreground">Real excitement from real players.</p>
          <div className="mt-8">
            <Testimonials />
          </div>
        </div>
      </section>

      <section aria-labelledby="final-cta" className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-4xl rounded-xl border border-border bg-card p-6 md:p-8 text-center">
          <h2 id="final-cta" className="text-pretty text-2xl md:text-3xl font-semibold">
            Ready to claim your bonus?
          </h2>
          <p className="mt-2 text-muted-foreground">
            400% Bonus + 145 Free Spins — win up to £2000 with your first deposit!
          </p>
          <div className="mt-6 flex justify-center">
            <CTAButton />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

function SignupForm() {
  const emailId = useId()
  const amountId = useId()
  const [email, setEmail] = useState("")
  const [amount, setAmount] = useState("20")
  const [submitted, setSubmitted] = useState<null | { email: string; amount: string }>(null)
  const [error, setError] = useState<string | null>(null)

  return (
    <form
      className="mt-6 grid gap-4 md:grid-cols-3"
      onSubmit={(e) => {
        e.preventDefault()
        setError(null)
        if (!email || !email.includes("@")) {
          setError("Please enter a valid email address.")
          return
        }
        if (Number.isNaN(Number(amount)) || Number(amount) < 20) {
          setError("Minimum deposit is €20.")
          return
        }
        setSubmitted({ email, amount })
      }}
      noValidate
    >
      <div className="md:col-span-2">
        <label htmlFor={emailId} className="block text-sm font-medium">
          Email
        </label>
        <input
          id={emailId}
          type="email"
          inputMode="email"
          required
          placeholder="you@example.com"
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 outline-none ring-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error && !email}
          aria-describedby={error && !email ? "email-error" : undefined}
        />
      </div>
      <div>
        <label htmlFor={amountId} className="block text-sm font-medium">
          Deposit Amount (€)
        </label>
        <input
          id={amountId}
          type="number"
          min={20}
          step="10"
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 outline-none ring-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="md:col-span-3">
        <div className="flex items-center gap-3">
          <CTAButton email={email} amount={amount} />
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center rounded-md bg-secondary px-5 text-sm font-semibold text-secondary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            Continue
          </button>
        </div>

        <div className="mt-3 min-h-6" aria-live="polite">
          {error ? (
            <p id="email-error" className="text-sm text-destructive-foreground">
              {error}
            </p>
          ) : submitted ? (
            <p className="text-sm text-muted-foreground">
              Thanks, {submitted.email}! Your deposit of €{submitted.amount} is noted. Use code <strong>IWINSUMMER145</strong> for 145 Free Spins.
            </p>
          ) : null}
        </div>
      </div>
    </form>
  )
}
