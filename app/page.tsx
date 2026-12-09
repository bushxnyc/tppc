import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ALL_FLAVORS, GALLERY, STORY_PILLARS, SITE } from "@/lib/data";
import { Reveal, CtaBand, Parallax } from "./components/ui";
import { Wordmark } from "./components/Logo";
import { FlavorCard } from "./components/FlavorCard";

export default function HomePage() {
  const featured = ALL_FLAVORS.filter((f) => f.featured).slice(0, 3);
  const galleryPreview = GALLERY.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest text-ivory-light">
        <Parallax
          from={-60}
          to={90}
          offset={["start start", "end start"] as never}
          className="absolute inset-x-0 -top-[14%] h-[128%] opacity-25"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage: "url('/photos/floral-three-tier.webp')",
              backgroundSize: "cover",
              backgroundPosition: "50% 42%",
            }}
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest/60 to-forest" />
        <div className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-36 sm:px-10 sm:pb-32 sm:pt-44 lg:px-14">
          <div className="flex items-center gap-4 sm:gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE.logo}
              alt="The Potted Poundcake logo"
              width={96}
              height={96}
              className="h-16 w-16 shrink-0 rounded-full object-cover drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)] sm:h-24 sm:w-24"
            />
            <div>
              <p className="text-[1.45rem] sm:text-[2rem]">
                <Wordmark light />
              </p>
              <p className="eyebrow mt-2 flex items-center gap-3 text-gold-light">
                <span className="hidden h-px w-10 bg-gold sm:block" />
                Artisan cakes · Hapeville, GA
              </p>
            </div>
          </div>

          <h1 className="mt-10 font-display text-[clamp(2.6rem,7.4vw,7rem)] font-medium leading-[0.9] tracking-[-0.02em]">
            <span className="block">Little Cakes.</span>
            <span className="block">
              <span className="italic text-gold-light">Big</span> Indulgence.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-ivory/85 sm:text-lg">
            Signature cake bars at our markets and pop-ups. Custom celebration cakes by inquiry.
            Handcrafted and beautifully finished.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/collection"
              className="group inline-flex items-center gap-3 rounded-full bg-terra px-8 py-4 text-sm font-medium text-ivory-light shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-terra-deep"
            >
              Explore the Collection
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/custom-cakes"
              className="text-sm font-medium text-ivory-light underline decoration-gold underline-offset-[6px] transition-colors hover:text-gold-light"
            >
              Commission a custom cake
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO / APPROACH */}
      <section className="bg-ivory px-6 py-16 sm:px-10 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-terra-deep">The approach</p>
          </div>
          <Reveal className="lg:col-span-9">
            <p className="font-display text-3xl leading-[1.32] text-forest sm:text-4xl lg:text-[3.2rem]">
              Every cake is made by hand, in small batches, and finished with the kind of care you can
              see — from the first stir to the final ribbon.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SIGNATURE COLLECTION PREVIEW */}
      <section className="relative overflow-hidden bg-forest px-6 py-16 text-ivory-light sm:px-10 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-light">The signature collection</p>
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Twelve flavors, <span className="italic">endless reasons.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-ivory/85">
                Our signature cake bars, made in small batches and finished by hand — available at our
                markets and pop-ups.
              </p>
              <Link
                href="/collection"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ivory-light underline decoration-gold underline-offset-[6px] transition-colors hover:text-gold-light"
              >
                View the full collection
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((flavor, i) => (
              <Reveal key={flavor.id} delay={i * 0.08}>
                <FlavorCard flavor={flavor} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM CAKES PREVIEW */}
      <section className="relative overflow-hidden bg-forest-deep px-6 py-16 text-ivory-light sm:px-10 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-gold-light">Custom celebration cakes</p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Made for the moments <span className="italic text-gold-light">worth marking.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ivory/85">
              Birthdays, showers, anniversaries and quiet milestones — custom cakes designed around your
              occasion and finished with care. Available by inquiry.
            </p>
            <Link
              href="/custom-cakes"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ivory-light underline decoration-gold underline-offset-[6px] transition-colors hover:text-gold-light"
            >
              See the portfolio
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {galleryPreview.map((g, i) => {
              const wide = i % 3 === 0;
              const [from, to] = wide ? [24, -24] : i % 2 === 0 ? [40, -40] : [-30, 60];
              return (
                <Reveal key={g.id} delay={i * 0.05} className={wide ? "col-span-2" : ""}>
                  <Parallax from={from} to={to}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.image}
                      alt={g.alt}
                      style={{ objectPosition: g.focus }}
                      className={`w-full rounded-[1.25rem] object-cover ${
                        wide ? "aspect-[16/9]" : "aspect-[4/5]"
                      }`}
                    />
                  </Parallax>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* STORY PILLARS */}
      <section className="bg-ivory px-6 py-16 sm:px-10 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-center gap-3 text-terra-deep">
            <Sparkles size={18} aria-hidden="true" />
            <p className="eyebrow">Why it tastes like a gift</p>
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {STORY_PILLARS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1} className="border-t border-forest/15 pt-8">
                <h3 className="font-display text-3xl text-forest">{p.t}</h3>
                <p className="mt-3 max-w-xs text-base leading-relaxed text-ink/75">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
