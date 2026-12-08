"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/data";
import { Wordmark } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ${
        solid
          ? "bg-ivory/95 backdrop-blur-xl border-forest/10 shadow-[0_8px_30px_-20px_rgba(36,69,54,0.5)]"
          : "bg-forest/30 backdrop-blur-md border-ivory/10"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
        <Link href="/" className="text-[1.3rem] sm:text-[1.5rem]" aria-label="The Potted Poundcake — home">
          <Wordmark light={!solid} />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.filter((n) => n.id !== "home").map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.id}
                href={item.to}
                className={`text-sm font-medium transition-colors ${
                  solid
                    ? active
                      ? "text-terra-deep"
                      : "text-forest hover:text-terra"
                    : active
                    ? "text-gold-light"
                    : "text-ivory-light hover:text-gold-light"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/inquiries"
            className="rounded-full bg-terra px-5 py-2.5 text-sm font-medium text-ivory-light transition-colors hover:bg-terra-deep"
          >
            Start an inquiry
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
            solid ? "border-forest/20 text-forest" : "border-ivory/30 text-ivory-light"
          }`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-forest/10 bg-ivory/98 px-6 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.id}
                href={item.to}
                className={`rounded-xl px-3 py-3 text-base font-medium ${
                  pathname === item.to ? "bg-forest/5 text-terra-deep" : "text-forest"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/inquiries"
              className="mt-3 rounded-full bg-terra px-5 py-3 text-center text-sm font-medium text-ivory-light"
            >
              Start an inquiry
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
