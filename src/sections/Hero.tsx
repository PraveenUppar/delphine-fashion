import GhostFibers from "@/components/GhostFibers";
import RotatingText from "@/components/RotatingText";
import CircularText from "@/components/CircularText";
import LazyMount from "@/components/LazyMount";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { hero, brand } from "@/content";

export default function Hero() {
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden lg:items-center">
      {/* Fibers only on desktop: on mobile the video fills the screen */}
      {desktop && (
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
      )}

      {/* Hero video: full-bleed on mobile, arched frame on desktop */}
      <div className="absolute inset-0 lg:inset-auto lg:top-24 lg:right-[var(--gutter)] lg:bottom-16 lg:aspect-[9/16] lg:max-h-[80svh] lg:w-auto lg:overflow-hidden lg:rounded-t-full lg:shadow-[0_30px_80px_-30px_rgba(91,42,58,0.45)]">
        <video
          className="h-full w-full object-cover object-top"
          src={hero.video}
          poster={hero.poster}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/60 to-transparent to-55% lg:hidden" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-[var(--gutter)] pt-20 pb-14 lg:pb-0">
        <p className="eyebrow mb-6">{hero.eyebrow}</p>
        <h1 className="display-xl max-w-5xl lg:max-w-[60%]">
          <span className="block">{hero.lead}</span>
          <RotatingText
            texts={hero.rotating}
            effect="blur"
            rotationInterval={2800}
            splitBy="words"
            mainClassName="italic-accent block"
          />
        </h1>
        <p className="mt-8 max-w-md text-base leading-relaxed text-ink sm:text-lg lg:text-ink-soft">{hero.sub}</p>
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

      <div className="absolute bottom-10 left-[calc(var(--gutter)+min(60%,48rem)-3.5rem)] z-10 hidden text-rose xl:block">
        <CircularText text={hero.badge} size={120} fontSize={11} spinDuration={22} color="#8f4a5c" onHover="slowDown" />
      </div>
    </section>
  );
}
