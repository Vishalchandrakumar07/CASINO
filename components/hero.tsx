import CTAButton from "./cta-button"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-center bg-cover"
        style={{
          backgroundImage: "url('/dark-casino-neon-roulette-chips-and-jackpot.jpg')",
        }}
      />
      {/* Overlay for contrast */}
      <div className="absolute inset-0 z-0 bg-background/80" />

      <div className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center relative z-10">
          {/* Hero Title */}
          <h1
            id="hero-title"
            className="text-balance text-3xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg"
          >
            400% Bonus + 145 Free Spins — Your Winning Streak Starts Now
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-4 text-pretty text-base md:text-lg text-muted-foreground drop-shadow-sm">
            Deposit just €20 and unlock the ultimate casino adventure. Spin, win, and claim massive rewards instantly!
          </p>

          {/* CTA Button */}
         <div className="mt-8 flex justify-center">
  <a href="#signup" className="w-max">
    <CTAButton />
  </a>
</div>


          {/* Feature Grid */}
          <dl className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div className="rounded-md border border-border bg-card/70 p-4 backdrop-blur-sm">
              <dt className="text-sm font-semibold text-white">Big Wins Await</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                Win up to £2000 instantly with your first deposit!
              </dd>
            </div>
            <div className="rounded-md border border-border bg-card/70 p-4 backdrop-blur-sm">
              <dt className="text-sm font-semibold text-white">Free Spins Galore</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                145 Free Spins using code IWINSUMMER145
              </dd>
            </div>
            <div className="rounded-md border border-border bg-card/70 p-4 backdrop-blur-sm">
              <dt className="text-sm font-semibold text-white">Instant Action</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                Deposit, spin, and feel the thrill in seconds.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
