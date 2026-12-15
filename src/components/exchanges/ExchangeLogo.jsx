import { useState } from "react";
import { exchangeLogoUrl } from "@/lib/exchangeLogo";

// The exchange's own logo; if it is missing or fails to load, fall back to initials.
export default function ExchangeLogo({ name, url }) {
  const [failed, setFailed] = useState(false);
  const src = exchangeLogoUrl(url);

  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">
      {src && !failed ? (
        <img
          src={src}
          alt={`${name} logo`}
          width="44"
          height="44"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-7 w-7 object-contain"
        />
      ) : (
        <span className="font-heading text-sm font-semibold text-primary">{name.slice(0, 2)}</span>
      )}
    </span>
  );
}