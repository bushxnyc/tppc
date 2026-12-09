import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Flavor } from "@/lib/data";

export function FlavorCard({ flavor, index }: { flavor: Flavor; index?: number }) {
  const available = flavor.status === "available";
  return (
    <article className="group flex h-full flex-col rounded-[1.5rem] border border-forest/10 bg-ivory-light p-7 transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(36,69,54,0.4)]">
      {flavor.image && (
        <div className="mb-6 overflow-hidden rounded-[1.1rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={flavor.image}
            alt={flavor.alt ?? flavor.name}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        {typeof index === "number" && (
          <span className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
        )}
        <span
          className={`eyebrow rounded-full border px-3 py-1 !text-[0.6rem] ${
            available
              ? "border-forest/20 text-forest"
              : "border-gold/40 text-gold"
          }`}
        >
          {available ? "Available" : "Coming soon"}
        </span>
      </div>
      <h3 className="mt-4 font-heading text-3xl font-bold leading-tight text-forest">
        {flavor.name}
      </h3>
      <p className="mt-1 font-display text-lg italic text-terra-deep">{flavor.note}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">{flavor.description}</p>
      <Link
        href={`/inquiries?type=signature-cakes&flavor=${flavor.id}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest underline decoration-gold underline-offset-[6px] transition-colors hover:text-terra"
      >
        Inquire about this flavor
        <ArrowRight size={15} />
      </Link>
    </article>
  );
}
