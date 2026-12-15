export function formatPrice(value) {
  if (value == null) return "—";
  if (value >= 1000) return `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  if (value >= 1) return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (value >= 0.01) return `$${value.toLocaleString("en-US", { maximumFractionDigits: 4 })}`;
  return `$${value.toLocaleString("en-US", { maximumSignificantDigits: 4 })}`;
}

export function formatMarketCap(value) {
  if (value == null) return "—";
  if (value >= 1e12) return `$${(value / 1e12).toLocaleString("en-US", { maximumFractionDigits: 2 })}T`;
  if (value >= 1e9) return `$${(value / 1e9).toLocaleString("en-US", { maximumFractionDigits: 1 })}B`;
  if (value >= 1e6) return `$${(value / 1e6).toLocaleString("en-US", { maximumFractionDigits: 1 })}M`;
  return `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}