"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type ScrollOffset = Parameters<typeof useScroll>[0] extends infer O
  ? O extends { offset?: infer F }
    ? F
    : never
  : never;

/**
 * Scroll-linked parallax, mirroring the original site's Framer Motion setup
 * (useScroll + useTransform on scrollYProgress). The wrapped content is
 * translated along Y from `from`→`to` (px) as the element passes the viewport.
 */
export function Parallax({
  children,
  from = 0,
  to = 0,
  offset = ["start end", "end start"] as unknown as ScrollOffset,
  className = "",
}: {
  children: ReactNode;
  from?: number;
  to?: number;
  offset?: ScrollOffset;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageIntro({
  eyebrow,
  lines,
  intro,
}: {
  eyebrow: string;
  lines: ReactNode[];
  intro: string;
}) {
  return (
    <section className="bg-ivory px-6 pb-10 pt-32 sm:px-10 sm:pt-40 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="eyebrow text-terra-deep">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[0.95] text-forest sm:text-6xl lg:text-7xl">
            {lines.map((l, i) => (
              <span key={i} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand({
  title = ["Planning something", "sweet?"],
  to = "/inquiries",
  label = "Start an inquiry",
}: {
  title?: string[];
  to?: string;
  label?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-terra px-6 py-16 text-ivory-light sm:px-10 sm:py-24 lg:px-14 lg:py-32">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          {title.map((t, i) => (
            <span key={i} className="block">
              {t}
            </span>
          ))}
        </h2>
        <Link
          href={to}
          className="group inline-flex w-fit items-center gap-3 rounded-full bg-ivory-light px-8 py-4 text-sm font-medium text-terra-deep transition-transform duration-300 hover:-translate-y-0.5"
        >
          {label}
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
