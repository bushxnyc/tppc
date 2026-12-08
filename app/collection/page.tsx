import type { Metadata } from "next";
import { COLLECTIONS } from "@/lib/data";
import { PageIntro, CtaBand, Reveal } from "../components/ui";
import { FlavorCard } from "../components/FlavorCard";

export const metadata: Metadata = {
  title: "The Signature Collection | The Potted Poundcake",
  description:
    "Twelve cake flavors across our Timeless and House Signature collections, plus a Southern Heritage favorite — handcrafted in small batches.",
};

export default function CollectionPage() {
  return (
    <>
      <PageIntro
        eyebrow="The signature collection"
        lines={["Little cakes,", <span key="b" className="italic text-terra-deep">big indulgence.</span>]}
        intro="Twelve cake flavors across our Timeless and House Signature collections, plus a Southern Heritage favorite — handcrafted in small batches. Our signature cake bars are available at our markets and pop-ups."
      />

      {COLLECTIONS.map((collection, ci) => (
        <section
          key={collection.id}
          className={`px-6 py-16 sm:px-10 sm:py-20 lg:px-14 ${ci % 2 === 0 ? "bg-ivory" : "bg-ivory-dark"}`}
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <h2 className="font-display text-4xl text-forest sm:text-5xl">{collection.title}</h2>
              <p className="mt-3 font-display text-xl italic text-terra-deep">{collection.subtitle}</p>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {collection.flavors.map((flavor, i) => (
                <Reveal key={flavor.id} delay={(i % 3) * 0.08}>
                  <FlavorCard
                    flavor={flavor}
                    index={collection.numbered === false ? undefined : i}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  );
}
