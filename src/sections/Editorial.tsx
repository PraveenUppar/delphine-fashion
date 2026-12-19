import HoloMosaic from "@/components/HoloMosaic";
import TextLoop from "@/components/TextLoop";
import LazyMount from "@/components/LazyMount";
import Reveal from "@/components/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { editorial } from "@/content";

export default function Editorial() {
  const reduced = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden py-[var(--section-pad)]">
      <LazyMount className="absolute inset-0 -z-10 opacity-60">
        <HoloMosaic color="#d9a3b0" metalColor="#f3d9d3" spectrum="pearl" lightMode paused={reduced} fade={0.5} />
      </LazyMount>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-paper via-paper/50 to-paper" />

      <div className="relative mx-auto max-w-7xl px-[var(--gutter)]">
        <Reveal>
          <p className="eyebrow mb-4">{editorial.eyebrow}</p>
          <h2 className="display-lg max-w-3xl">{editorial.title}</h2>
          <p className="mt-6 max-w-lg text-ink-soft sm:text-lg">{editorial.body}</p>
        </Reveal>
        <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-border pt-8">
          {editorial.stats.map((s) => (
            <div key={s.l}>
              <dt className="font-display text-4xl text-rose sm:text-6xl">{s.n}</dt>
              <dd className="eyebrow mt-2 !text-ink-soft !tracking-[0.18em]">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-16 h-40 sm:h-56">
        <TextLoop text={editorial.loop} shape="wave" speed={0.6} fontSize={30} color="#f8f1ec" ribbon ribbonColor="#8f4a5c" uppercase={false} edgeFade={0.1} />
      </div>
    </section>
  );
}
