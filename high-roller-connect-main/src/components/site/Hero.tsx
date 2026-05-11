import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Decorative gold ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-gold)" }}
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <p className="mb-4 inline-block rounded-full border border-primary/40 bg-primary/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-primary">
          Newcastle &amp; Surrounding Area
        </p>
        <h1 className="font-display text-5xl leading-tight text-foreground md:text-7xl">
          Unforgettable{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-gold)" }}
          >
            Casino Nights
          </span>{" "}
          for Your Event
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Bring the glamour of Vegas to your wedding or corporate event with
          authentic blackjack and roulette tables, hosted by professional
          croupiers.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="font-medium">
            <a href="#contact">Book Your Event</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/10 hover:text-primary"
          >
            <a href="#services">Explore Our Games</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
