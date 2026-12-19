import ScrollVelocity from "@/components/ScrollVelocity";
import { marquee } from "@/content";

export default function Marquee() {
  return (
    <section aria-label="Services" className="border-y border-border bg-paper-alt py-6 sm:py-8">
      <ScrollVelocity
        texts={[marquee.join("  ✦  ") + "  ✦  ", marquee.slice().reverse().join("  ✦  ") + "  ✦  "]}
        velocity={60}
        fontSize="clamp(2rem, 7vw, 4.5rem)"
        color="#2b1a20"
        outlineAlternate
        fadeEdges
        className="font-display italic"
      />
    </section>
  );
}
