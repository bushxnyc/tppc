"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryItem } from "@/lib/data";

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const prev = () => setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length));
  const next = () => setActive((i) => (i === null ? i : (i + 1) % items.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View ${g.label}`}
            className="group relative overflow-hidden rounded-[1.25rem]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={g.image}
              alt={g.alt}
              style={{ objectPosition: g.focus }}
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute inset-x-0 bottom-0 p-4 text-left text-xs font-medium text-ivory-light opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {g.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/95 p-4 sm:p-8"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Custom cake photo viewer"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory-light transition-colors hover:bg-ivory/10"
            >
              <X size={20} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-ivory-light transition-colors hover:bg-ivory/10 sm:left-8"
            >
              <ChevronLeft size={22} />
            </button>
            <motion.figure
              key={items[active].id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={items[active].image}
                alt={items[active].alt}
                className="max-h-[78vh] w-full rounded-2xl object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-ivory/85">
                {items[active].label}
              </figcaption>
            </motion.figure>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-ivory-light transition-colors hover:bg-ivory/10 sm:right-8"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
