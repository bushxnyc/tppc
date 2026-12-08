import type { Metadata } from "next";
import { GALLERY, COMMISSION_STEPS } from "@/lib/data";
import { PageIntro, CtaBand, Reveal } from "../components/ui";
import { Gallery } from "../components/Gallery";

export const metadata: Metadata = {
  title: "Custom Celebration Cakes | The Potted Poundcake",
  description:
    "A selection of recent custom celebration cakes. Every commission begins with a conversation about your occasion, your style and the flavors you love.",
};

export default function CustomCakesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Custom celebration cakes"
        lines={["Made for the", <span key="m" className="italic text-terra-deep">moments that matter.</span>]}
        intro="A selection of recent custom celebration cakes. Every commission begins with a conversation about your occasion, your style and the flavors you love."
      />

      {/* GALLERY */}
      <section className="bg-ivory px-6 py-10 sm:px-10 lg:px-14">
        <Gallery items={GALLERY} />
        <p className="mx-auto mt-8 max-w-[1400px] text-sm italic text-ink/60">
          Shared with permission from our customers.
        </p>
      </section>

      {/* HOW A COMMISSION WORKS */}
      <section className="bg-forest px-6 py-16 text-ivory-light sm:px-10 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow text-gold-light">How a commission works</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              From first idea to <span className="italic">final slice.</span>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
            {COMMISSION_STEPS.map((step, i) => (
              <div key={step.t} className="bg-forest p-8">
                <span className="font-display text-sm text-gold-light">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl">{step.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={["Dreaming up", "something?"]} label="Inquire about a commission" />
    </>
  );
}
