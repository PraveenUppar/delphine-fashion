import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { brand, nav } from "@/content";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || open ? "bg-paper-alt/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-[var(--gutter)]">
        <a href="#top" className="font-display text-lg tracking-[0.3em] text-ink">
          {brand.short}
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="eyebrow !text-ink/80 transition-colors hover:!text-rose">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden rounded-none border-rose/60 bg-transparent text-rose hover:bg-rose hover:text-paper sm:inline-flex" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Book
          </Button>
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
          >
            <span className={`h-px w-6 bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-[var(--gutter)] pb-8 md:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-display border-b border-border py-4 text-3xl text-ink">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
