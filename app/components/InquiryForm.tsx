"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { INQUIRY_TYPES, ALL_FLAVORS, SITE } from "@/lib/data";

function FormInner() {
  const params = useSearchParams();
  const [type, setType] = useState("general");
  const [flavor, setFlavor] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = params.get("type");
    const f = params.get("flavor");
    if (t && INQUIRY_TYPES.some((i) => i.value === t)) setType(t);
    if (f) setFlavor(f);
  }, [params]);

  const inputClass =
    "mt-2 w-full rounded-xl border border-forest/20 bg-ivory-light px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-terra focus:ring-2 focus:ring-gold/40";

  if (submitted) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-forest/30 bg-ivory-light p-10 text-center">
        <h3 className="font-display text-3xl text-forest">Thank you</h3>
        <p className="mt-4 text-sm leading-relaxed text-ink/75">
          Your note has been received. If anything is time-sensitive, you&apos;re welcome to email{" "}
          <a href={`mailto:${SITE.email}`} className="text-terra underline underline-offset-4">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-[1.5rem] border border-forest/10 bg-ivory-light p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-forest">
          Name
          <input required name="name" className={inputClass} placeholder="Your name" />
        </label>
        <label className="block text-sm font-medium text-forest">
          Email
          <input required type="email" name="email" className={inputClass} placeholder="you@email.com" />
        </label>
      </div>

      <label className="mt-5 block text-sm font-medium text-forest">
        Inquiry type
        <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass}>
          {INQUIRY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      {type === "signature-cakes" && (
        <label className="mt-5 block text-sm font-medium text-forest">
          Flavor
          <select value={flavor} onChange={(e) => setFlavor(e.target.value)} className={inputClass}>
            <option value="">No preference</option>
            {ALL_FLAVORS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="mt-5 block text-sm font-medium text-forest">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className={inputClass}
          placeholder="Tell me about your occasion, quantities or questions."
        />
      </label>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-terra px-8 py-4 text-sm font-medium text-ivory-light transition-colors hover:bg-terra-deep sm:w-auto"
      >
        Send inquiry
      </button>
    </form>
  );
}

export function InquiryForm() {
  return (
    <Suspense fallback={<div className="h-96 rounded-[1.5rem] border border-forest/10 bg-ivory-light" />}>
      <FormInner />
    </Suspense>
  );
}
