// A tiny integer hash. The opening sky is generated from it, so the server's
// HTML and the browser paint exactly the same scene — no hydration surprises.
export const hash = (n) => {
  let x = (n + 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
};

// A hash-rounded value inside a range, stable across engines.
export const at = (n, from, to) => Math.round((from + hash(n) * (to - from)) * 10) / 10;