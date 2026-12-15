import { useState } from "react";

// The coin's own logo; if it is missing or fails to load, fall back to initials.
export default function CoinLogo({ image, symbol }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image) && !failed;

  if (!showImage) {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[0.6rem] font-semibold uppercase text-secondary-foreground">
        {String(symbol || "").slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={image}
      alt=""
      width="24"
      height="24"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-6 w-6 shrink-0 rounded-full"
    />
  );
}