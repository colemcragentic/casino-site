import { Spade, Disc3, Check } from "lucide-react";

const services = [
  {
    icon: Spade,
    name: "Blackjack",
    tagline: "The classic game of 21",
    desc: "Our blackjack tables seat up to seven players, with a professional dealer who explains the rules and keeps the energy high all night.",
    includes: [
      "Full-size casino blackjack table",
      "Professional croupier",
      "Premium cards & chips",
      "Fun money & prize options",
    ],
  },
  {
    icon: Disc3,
    name: "Roulette",
    tagline: "Place your bets — rouge ou noir?",
    desc: "Our authentic roulette wheel is the centrepiece of any event. Watch guests gather as the ball spins for that signature casino moment.",
    includes: [
      "Full-size roulette wheel & layout",
      "Professional croupier",
      "Branded fun-money chips",
      "Leaderboard for prize giveaways",
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="border-y border-border/60 bg-card/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary">
            Our Tables
          </p>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            Two iconic games, endless fun
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.name}
              className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-8 transition-all hover:border-primary/60"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "var(--gradient-gold)" }}
              />
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-3xl text-foreground">
                {s.name}
              </h3>
              <p className="mt-1 text-sm uppercase tracking-wider text-primary">
                {s.tagline}
              </p>
              <p className="mt-4 text-muted-foreground">{s.desc}</p>
              <ul className="mt-6 space-y-2">
                {s.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-foreground/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
