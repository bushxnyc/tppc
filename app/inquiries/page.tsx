import type { Metadata } from "next";
import { MapPin, Mail } from "lucide-react";
import { MARKETS, SITE } from "@/lib/data";
import { PageIntro } from "../components/ui";
import { InquiryForm } from "../components/InquiryForm";

export const metadata: Metadata = {
  title: "Inquiries | The Potted Poundcake",
  description:
    "Signature cake bars are available at our markets and pop-ups; custom celebration cakes are available by inquiry.",
};

export default function InquiriesPage() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = MARKETS.filter((m) => m.confirmed && m.date >= today);

  return (
    <>
      <PageIntro
        eyebrow="Inquiries"
        lines={["Let's make something", <span key="s" className="italic text-terra-deep">sweet together.</span>]}
        intro="Signature cake bars are available at our markets and pop-ups; custom celebration cakes are available by inquiry. Send a note using the form, or reach out by email."
      />

      <section className="bg-ivory px-6 pb-16 sm:px-10 sm:pb-24 lg:px-14">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.4fr_1fr]">
          <InquiryForm />

          <aside className="space-y-10">
            {/* WHERE TO BUY */}
            <div className="rounded-[1.5rem] bg-forest p-8 text-ivory-light">
              <p className="eyebrow text-gold-light">Where to buy</p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/85">
                Our signature cake bars are available at markets and pop-ups. Custom celebration cakes are
                available by inquiry.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ivory-light underline decoration-gold underline-offset-[6px] hover:text-gold-light"
              >
                <Mail size={16} />
                {SITE.email}
              </a>
            </div>

            {/* MARKETS */}
            <div className="rounded-[1.5rem] border border-forest/15 p-8">
              <p className="eyebrow text-terra-deep">Markets &amp; pop-ups</p>
              <h2 className="mt-4 font-display text-3xl text-forest">
                Where to find <span className="italic">us next</span>
              </h2>
              {upcoming.length > 0 ? (
                <ul className="mt-6 divide-y divide-forest/10">
                  {upcoming.map((m) => (
                    <li key={m.id} className="py-5">
                      <p className="font-display text-xl text-forest">{m.name}</p>
                      <p className="mt-1 text-sm text-ink/70">
                        {new Date(m.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}{" "}
                        · {m.time}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/70">
                        <MapPin size={14} /> {m.venue}, {m.city}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
                  Upcoming market dates will be announced here.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
