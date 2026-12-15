export default function SaplingWordmark() {
  return (
    <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
      Crypto{" "}
      <span className="text-primary">
        Saplin
        <span className="relative inline-block leading-none">
          g
          {/* Baby sapling growing out of the top of the g */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="absolute left-1/2 h-[0.46em] w-[0.46em] -translate-x-1/2 text-primary"
            style={{ bottom: "calc(100% - 0.26em)" }}
          >
            <path d="M12 23V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 14.5c0-4.1 3.1-7.2 8.2-7.2 0 5.1-3.1 8.2-8.2 8.2Z" fill="currentColor" opacity="0.9" />
            <path d="M12 17.5c0-3.2-2.5-5.6-6.8-5.6 0 4 2.6 6.4 6.8 6.4Z" fill="currentColor" opacity="0.6" />
          </svg>

          {/* Roots spreading out from under the g */}
          <svg
            viewBox="0 0 32 18"
            fill="none"
            aria-hidden="true"
            className="absolute left-1/2 h-[0.32em] w-[0.66em] -translate-x-1/2 text-primary/50"
            style={{ top: "calc(100% - 0.15em)" }}
          >
            <path d="M16 1v7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M16 6c-2.6 1.7-4.1 3.8-4.6 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M16 6c2.6 1.7 4.1 3.8 4.6 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M16 8v7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
      </span>
    </span>
  );
}