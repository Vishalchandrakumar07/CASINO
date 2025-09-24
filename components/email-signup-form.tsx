"use client"

import { useState, useId } from "react"
import CTAButton from "./cta-button"

export default function SignupForm() {
  const emailId = useId()
  const amountId = useId()

  const [email, setEmail] = useState("")
  const [amount, setAmount] = useState("20")
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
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

    setSubmitted(true)
  }

  return (
    <form className="mt-6 grid gap-4 md:grid-cols-3" onSubmit={handleSubmit} noValidate>
      <div className="md:col-span-2">
        <label htmlFor={emailId} className="block text-sm font-medium">
          Email
        </label>
        <input
          id={emailId}
          type="email"
          placeholder="you@example.com"
          required
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          step={10}
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="md:col-span-3 flex flex-col gap-3">
        <CTAButton email={email} amount={amount} />
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-md bg-secondary px-5 text-sm font-semibold text-secondary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          Continue
        </button>

        {error && <p className="text-sm text-destructive-foreground">{error}</p>}
        {submitted && !error && (
          <p className="text-sm text-muted-foreground">
            Thanks, {email}! Your deposit of €{amount} is noted. Use code <strong>IWINSUMMER145</strong> for 145 Free Spins.
          </p>
        )}
      </div>
    </form>
  )
}
