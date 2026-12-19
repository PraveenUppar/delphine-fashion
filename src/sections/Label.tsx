import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { label } from "@/content";

export default function Label() {
  return (
    <section id="label" className="bg-paper-alt py-[var(--section-pad)]">
      <div className="mx-auto max-w-7xl px-[var(--gutter)]">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">{label.eyebrow}</p>
          <h2 className="display-lg">
            Dressed by <span className="italic-accent">Delphine</span>
          </h2>
          <p className="mt-6 text-ink-soft sm:text-lg">{label.body}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-3">
          {label.pieces.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.12} className={i === 1 ? "sm:mt-16" : ""}>
              <figure className="group">
                <div className="aspect-[4/5] overflow-hidden bg-blush">
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-b border-border pb-3">
                  <span className="font-display text-2xl">{p.name}</span>
                  <span className="eyebrow !tracking-[0.18em] !text-ink-soft">{p.note}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-2 sm:gap-4">
          {label.fabrics.map((f) => (
            <div key={f.src} className="aspect-square overflow-hidden bg-blush">
              <img src={f.src} alt={f.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Button
            className="h-12 rounded-none bg-rose px-8 text-xs tracking-[0.25em] uppercase text-paper hover:bg-rose-soft"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            {label.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
