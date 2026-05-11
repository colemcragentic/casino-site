import { useEffect, useState } from "react";
import { Spade } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 text-primary">
          <Spade className="h-5 w-5" />
          <span className="font-display text-lg tracking-wide">
            Tyne Casino Events
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#services" className="transition-colors hover:text-primary">
            Services
          </a>
          <a href="#about" className="transition-colors hover:text-primary">
            About
          </a>
          <a href="#location" className="transition-colors hover:text-primary">
            Location
          </a>
          <a
            href="#contact"
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Book Now
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground md:hidden"
        >
          Book
        </a>
      </div>
    </header>
  );
}
