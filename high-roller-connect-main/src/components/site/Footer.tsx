import { Spade } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <div className="flex items-center gap-2 text-primary">
          <Spade className="h-4 w-4" />
          <span className="font-display tracking-wide">
            Tyne Casino Events
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Newcastle upon Tyne · hello@tynecasinoevents.co.uk
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Tyne Casino Events. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
