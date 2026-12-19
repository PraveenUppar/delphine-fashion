import { useState } from "react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { brand, contact } from "@/content";

const field =
  "w-full border-b border-border bg-transparent py-3 text-base text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-rose";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-[var(--section-pad)]">
      <div className="mx-auto grid max-w-7xl gap-14 px-[var(--gutter)] lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-4">{contact.eyebrow}</p>
          <h2 className="display-lg">{contact.title}</h2>
          <p className="mt-6 max-w-md text-ink-soft sm:text-lg">{contact.body}</p>
          <p className="mt-8 text-sm text-ink-soft">
            {brand.email}
            <br />
            {brand.instagram}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true); // TODO: wire to Formspree / Web3Forms endpoint
            }}
            className="grid gap-6"
          >
            <input required className={field} placeholder="Your name" aria-label="Your name" />
            <input required type="email" className={field} placeholder="Email" aria-label="Email" />
            <select className={field + " appearance-none"} aria-label="Enquiry type" defaultValue="model">
              <option value="model">Book a model</option>
              <option value="label">Label / wholesale / press</option>
              <option value="other">Something else</option>
            </select>
            <textarea rows={3} className={field} placeholder="Tell us about the project" aria-label="Project details" />
            <Button
              type="submit"
              className="mt-2 h-12 w-full rounded-none bg-rose text-xs tracking-[0.25em] uppercase text-paper hover:bg-rose-soft sm:w-fit sm:px-10"
            >
              {sent ? "Thank you ✦" : "Send enquiry"}
            </Button>
          </form>
        </Reveal>
      </div>
      <footer className="mx-auto mt-24 flex max-w-7xl flex-col gap-2 border-t border-border px-[var(--gutter)] pt-8 text-xs text-ink-soft sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>{brand.note}</span>
      </footer>
    </section>
  );
}
