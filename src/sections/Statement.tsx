import TechText from "@/components/TechText";
import LazyMount from "@/components/LazyMount";
import { statement } from "@/content";

export default function Statement() {
  return (
    <section className="bg-paper-alt py-[var(--section-pad)]">
      <LazyMount className="h-[44svh] min-h-[280px] w-full">
        <TechText
          text={statement.text}
          fontFamily='"Instrument Serif", serif'
          fontWeight={400}
          fontSize={200}
          color="#2b1a20"
          accentColor="#8f4a5c"
          intro="assemble"
          labels={false}
          guides={false}
        />
      </LazyMount>
      <p className="eyebrow mt-4 text-center !text-ink-soft">{statement.caption}</p>
    </section>
  );
}
