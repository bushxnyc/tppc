import Link from "next/link";
import { NAV, SITE } from "@/lib/data";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep px-6 py-16 text-ivory-light sm:px-10 lg:px-14">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-2xl" aria-label="The Potted Poundcake — home">
            <Wordmark light />
          </Link>
          <p className="eyebrow mt-4 flex items-center gap-3 text-gold-light">
            <span className="hidden h-px w-10 bg-gold sm:block" />
            Artisan cakes · {SITE.location}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/80">
            Signature cake bars are available at our markets and pop-ups; custom celebration cakes are
            available by inquiry. Send a note using the form, or reach out by email.
          </p>
        </div>

        <div>
          <p className="eyebrow text-gold-light">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/85">
            {NAV.map((item) => (
              <li key={item.id}>
                <Link href={item.to} className="underline-offset-4 hover:text-gold-light hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-light">Get in touch</p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-5 block break-all text-sm text-ivory/85 underline-offset-4 hover:text-gold-light hover:underline"
          >
            {SITE.email}
          </a>
          <p className="mt-4 text-sm text-ivory/70">{SITE.location}</p>
          <p className="mt-8 font-display text-xl italic text-gold-light">{SITE.tagline}.</p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1400px] flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <p>Handcrafted in {SITE.location}.</p>
      </div>
    </footer>
  );
}
