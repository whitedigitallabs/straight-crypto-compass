import { createServerFn } from "@tanstack/react-start";

const GECKO_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h";
const PAPRIKA_URL = "https://api.coinpaprika.com/v1/tickers?limit=100";
const CACHE_MS = 5 * 60 * 1000;

// Reliable logo CDN keyed by ticker — used when the price source sends no logo.
const logoFor = (symbol) =>
  symbol ? `https://assets.coincap.io/assets/icons/${String(symbol).toLowerCase()}@2x.png` : null;

let cache = { at: 0, data: null };

function fromGecko(rows) {
  return rows.map((coin) => ({
    id: coin.id,
    rank: coin.market_cap_rank,
    name: coin.name,
    symbol: String(coin.symbol || "").toUpperCase(),
    image: coin.image || logoFor(coin.symbol),
    price: coin.current_price,
    change24h: coin.price_change_percentage_24h,
    marketCap: coin.market_cap,
    volume24h: coin.total_volume ?? null,
  }));
}

function fromPaprika(rows) {
  return rows.map((coin) => ({
    id: coin.id,
    rank: coin.rank,
    name: coin.name,
    symbol: String(coin.symbol || "").toUpperCase(),
    image: logoFor(coin.symbol),
    price: coin.quotes?.USD?.price ?? null,
    change24h: coin.quotes?.USD?.percent_change_24h ?? null,
    marketCap: coin.quotes?.USD?.market_cap ?? null,
    volume24h: coin.quotes?.USD?.volume_24h ?? null,
  }));
}

async function fetchRows(url) {
  const response = await fetch(url, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`Price source responded ${response.status}`);
  return response.json();
}

export const getTopCoins = createServerFn({ method: "GET" }).handler(async () => {
  if (cache.data && Date.now() - cache.at < CACHE_MS) return cache.data;

  let coins = [];
  let source = "CoinGecko";

  try {
    coins = fromGecko(await fetchRows(GECKO_URL));
  } catch {
    try {
      coins = fromPaprika(await fetchRows(PAPRIKA_URL));
      source = "CoinPaprika";
    } catch {
      return { coins: [], source: null, updatedAt: null, available: false };
    }
  }

  const data = { coins, source, updatedAt: Date.now(), available: true };
  cache = { at: Date.now(), data };
  return data;
});