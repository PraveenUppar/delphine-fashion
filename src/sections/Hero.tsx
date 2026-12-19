import GhostFibers from "@/components/GhostFibers";
import RotatingText from "@/components/RotatingText";
import CircularText from "@/components/CircularText";
import LazyMount from "@/components/LazyMount";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hero, brand } from "@/content";

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <LazyMount className="absolute inset-0" margin="0px">
        <GhostFibers
          glowColor="#d8a0b0"
          lineColor="#8f4a5c"
          secondaryColor="#e9cfca"
          lightMode
          brightness={1}
          vignette={0.3}
          paused={reduced}
          dpr={1.25}
        />
      </LazyMount>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/40 via-transparent to-paper" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-[var(--gutter)] pt-20">
        <p className="eyebrow mb-6">{hero.eyebrow}</p>
        <h1 className="display-xl max-w-5xl">
          <span className="block">{hero.lead}</span>
          <RotatingText
            texts={hero.rotating}
            effect="blur"
            rotationInterval={2800}
            splitBy="words"
            mainClassName="italic-accent block"
          />
        </h1>
        <p className="mt-8 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">{hero.sub}</p>
        <div className="mt-10 flex items-center gap-6">
          <Button
            size="lg"
            className="h-12 rounded-none bg-rose px-8 text-xs tracking-[0.25em] uppercase text-paper hover:bg-rose-soft"
            onClick={() => document.getElementById("models")?.scrollIntoView({ behavior: "smooth" })}
          >
            {hero.cta}
          </Button>
          <span className="eyebrow !text-ink-soft hidden sm:block">{brand.city}</span>
        </div>
      </div>

      <div className="absolute right-[var(--gutter)] bottom-10 z-10 hidden text-rose sm:block">
        <CircularText text={hero.badge} size={120} fontSize={11} spinDuration={22} color="#8f4a5c" onHover="slowDown" />
      </div>
    </section>
  );
}
