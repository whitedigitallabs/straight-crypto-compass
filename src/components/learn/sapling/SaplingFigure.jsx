export default function SaplingFigure({ className }) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="20" cy="44.5" rx="11" ry="2.6" className="fill-ink/10" />
      <path
        d="M20 44.5c0-7-.7-13 0-20"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        className="stroke-moss"
      />
      <path d="M20 32c-6.4 0-10-4.4-10-9.4 6 .1 9.8 3.6 10 9.4Z" className="fill-pine" />
      <path d="M20 26c5.6.2 8.8-3.4 9-8-5.4.2-8.7 3.2-9 8Z" className="fill-moss" />
      <path d="M20 22c-3.6-.4-5.6-3-5.6-6.4 3.4.4 5.4 2.8 5.6 6.4Z" className="fill-pine/85" />
      <circle cx="29.6" cy="14.4" r="1.5" className="fill-gold" />
    </svg>
  );
}