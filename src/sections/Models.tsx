import CircularCarousel from "@/components/CircularCarousel";
import HoloMosaic from "@/components/HoloMosaic";
import LazyMount from "@/components/LazyMount";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Reveal from "@/components/Reveal";
import { models } from "@/content";

export default function Models() {
  const reduced = useReducedMotion();
  return (
    <section id="models" className="relative isolate overflow-hidden py-[var(--section-pad)]">
      <LazyMount className="absolute inset-0 -z-10 opacity-60">
        <HoloMosaic color="#d9a3b0" metalColor="#f3d9d3" spectrum="pearl" lightMode paused={reduced} fade={0.5} />
      </LazyMount>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-paper via-paper/50 to-paper" />
      <div className="mx-auto max-w-7xl px-[var(--gutter)]">
        <Reveal>
          <p className="eyebrow mb-4">The Roster</p>
          <h2 className="display-lg max-w-2xl">
            Meet the <span className="italic-accent">faces</span> of the season
          </h2>
        </Reveal>
      </div>
      <div className="mt-10 h-[70svh] min-h-[460px] w-full sm:mt-16">
        <CircularCarousel
          items={models}
          preset="cylinder"
          intro="rise"
          autoplay="drift"
          speed={0.35}
          cardWidth={260}
          aspectRatio={0.8}
          captions
          pauseOnHover
          fadeColor="#f8f1ec"
          cornerRadius={4}
        />
      </div>
      <p className="eyebrow mt-6 text-center !text-ink-soft">Drag to explore</p>
    </section>
  );
}
