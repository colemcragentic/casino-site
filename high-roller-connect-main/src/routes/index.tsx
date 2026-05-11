import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { LocationSection } from "@/components/site/LocationSection";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Fun Casino Hire Newcastle | Blackjack & Roulette for Weddings & Events",
      },
      {
        name: "description",
        content:
          "Fun casino hire in Newcastle. Authentic blackjack & roulette tables with professional croupiers for weddings, corporate events & parties.",
      },
      {
        property: "og:title",
        content: "Fun Casino Hire Newcastle | Tyne Casino Events",
      },
      {
        property: "og:description",
        content:
          "Authentic blackjack & roulette tables with professional croupiers for weddings and corporate events across the North East.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <LocationSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
