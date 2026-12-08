export function BadgeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 80" className={className} fill="none" aria-hidden="true">
      <path
        d="M30 76C30 76 4 60 4 32C4 14 16 6 30 4C44 6 56 14 56 32C56 60 30 76 30 76Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="brand-logo inline-flex items-baseline leading-none">
      <span className={`brand-the ${light ? "text-gold-light" : "text-terra"}`}>The</span>
      <span
        className={`brand-potted relative ml-[0.22em] ${light ? "text-ivory-light" : "text-forest"}`}
      >
        Potted
        <BadgeMark
          className={`absolute -top-[0.42em] right-[0.6em] w-[0.42em] rotate-[28deg] ${
            light ? "text-gold-light" : "text-gold"
          }`}
        />
      </span>
      <span className={`brand-poundcake ml-[0.18em] ${light ? "text-gold-light" : "text-terra-deep"}`}>
        Poundcake
      </span>
    </span>
  );
}
