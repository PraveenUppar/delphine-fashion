import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/sections/Header";
import Hero from "@/sections/Hero";
import Marquee from "@/sections/Marquee";
import Models from "@/sections/Models";
import Label from "@/sections/Label";
import Campaigns from "@/sections/Campaigns";
import Editorial from "@/sections/Editorial";
import Statement from "@/sections/Statement";
import Contact from "@/sections/Contact";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Campaigns />
        <Label />
        <Models />
        <Editorial />
        <Statement />
        <Contact />
      </main>
    </>
  );
}
