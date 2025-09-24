"use client"

import { useState } from "react"
import { Gift } from "lucide-react"

interface CTAButtonProps {
  email: string
  amount: string
}

export default function CTAButton({ email, amount }: CTAButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleClick = async () => {
    if (!email || !amount) {
      alert("Please enter your email and deposit amount first.")
      return
    }

    try {
      // Copy bonus code
      await navigator.clipboard.writeText("IWINSUMMER145")
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)

      // Send data to Make.com webhook
      await fetch("https://hook.eu2.make.com/tu2i9ysfvfsdlhsq9971med6te2owt9t", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, amount }),
      })

      // Redirect to affiliate link
      window.location.href =
        "https://leadads.go2jump.org/aff_c?offer_id=73648&aff_id=10843"
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      aria-label="Claim your bonus and free spins"
    >
      <Gift className="size-5" aria-hidden="true" />
      <span>Claim Your Bonus & Free Spins</span>
      <span className="sr-only">Bonus code IWINSUMMER145 will be copied</span>
      <span className="ml-1 text-xs font-normal text-primary-foreground/80" aria-live="polite">
        {copied ? "Code copied!" : ""}
      </span>
    </button>
  )
}
