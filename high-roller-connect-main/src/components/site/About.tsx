import { Users, Sparkles, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Professional Croupiers",
    desc: "Friendly, experienced dealers who teach guests as they play.",
  },
  {
    icon: Sparkles,
    title: "Authentic Tables",
    desc: "Full-size casino tables with premium chips and cards.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Insured",
    desc: "Tailored packages with public liability insurance included.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            A night your guests will never forget
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            We bring fun-money casino entertainment to weddings, corporate
            functions and private parties across the North East — all the thrill
            of the casino floor, none of the risk.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-border/60 bg-card p-6 text-center transition-colors hover:border-primary/40"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
