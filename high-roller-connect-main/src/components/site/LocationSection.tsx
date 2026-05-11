import { MapPin } from "lucide-react";

export function LocationSection() {
  return (
    <section id="location" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <MapPin className="h-7 w-7" />
        </div>
        <h2 className="font-display text-4xl text-foreground md:text-5xl">
          Based in Newcastle
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          We proudly serve Newcastle upon Tyne and the surrounding North East —
          including Gateshead, Durham, Sunderland, Northumberland and beyond.
          Travel further? Just ask.
        </p>
        <div className="mx-auto mt-10 flex max-w-xs items-center justify-center gap-3 rounded-full border border-primary/30 bg-card px-6 py-3 text-sm text-foreground">
          <span
            className="h-2 w-2 rounded-full bg-primary"
            style={{ boxShadow: "0 0 12px var(--gold)" }}
          />
          Available 7 days a week
        </div>
      </div>
    </section>
  );
}
