import type { Metadata } from "next";
import { HandHeart, Layers, Gift } from "lucide-react";
import { STORY_PILLARS, SITE } from "@/lib/data";
import { PageIntro, CtaBand, Reveal } from "../components/ui";

export const metadata: Metadata = {
  title: "Our Story | The Potted Poundcake",
  description:
    "The Potted Poundcake is a boutique artisan bakery in Hapeville, Georgia, devoted to desserts that feel like a gift.",
};

const icons = [HandHeart, Layers, Gift];

export default function OurStoryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our story"
        lines={["Little details,", <span key="s" className="italic text-terra-deep">lovingly made.</span>]}
        intro="A boutique artisan bakery devoted to small-batch cakes and the moments they make a little sweeter."
      />

      {/* NARRATIVE */}
      <section className="bg-ivory px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-ink/80">
          <p className="font-display text-3xl leading-snug text-forest sm:text-4xl">
            The Potted Poundcake is a boutique artisan bakery in {SITE.location}, devoted to desserts
            that feel like a gift.
          </p>
          <p>
            Every signature cake bar and custom celebration cake is made by hand and in small batches, so
            each one receives the time and attention it deserves.
          </p>
          <p>
            Presentation matters here as much as flavor — careful finishing, considered details and
            packaging worth pausing over before the first bite.
          </p>
          <p className="font-display text-2xl italic text-terra-deep">{SITE.tagline}.</p>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-forest px-6 py-16 text-ivory-light sm:px-10 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-3">
          {STORY_PILLARS.map((p, i) => {
            const Icon = icons[i] ?? HandHeart;
            return (
              <Reveal key={p.t} delay={i * 0.1} className="border-t border-ivory/20 pt-8">
                <Icon className="text-gold-light" size={28} aria-hidden="true" />
                <h2 className="mt-6 font-display text-3xl">{p.t}</h2>
                <p className="mt-3 max-w-xs text-base leading-relaxed text-ivory/85">{p.d}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
