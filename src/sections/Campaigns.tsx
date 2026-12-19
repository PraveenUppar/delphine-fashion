import LiquidDrag from "@/components/LiquidDrag";
import LazyMount from "@/components/LazyMount";
import Reveal from "@/components/Reveal";
import { campaigns } from "@/content";

export default function Campaigns() {
  return (
    <section id="campaigns" className="bg-paper-alt">
      <div className="mx-auto max-w-7xl px-[var(--gutter)] pt-[var(--section-pad)] pb-10">
        <Reveal>
          <p className="eyebrow mb-4">Campaigns</p>
          <h2 className="display-lg max-w-2xl">
            Four looks, <span className="italic-accent">one mood</span>
          </h2>
        </Reveal>
      </div>
      <LazyMount className="h-[85svh] min-h-[520px] w-full">
        <LiquidDrag
          items={campaigns}
          fontFamily='"Instrument Serif", serif'
          fontWeight={400}
          showArrows
          loop
        />
      </LazyMount>
    </section>
  );
}
