// One place for exchange logo URLs: the site's own favicon, at 128px, keyed by domain.
export function exchangeLogoUrl(url) {
  try {
    const host = new URL(url).hostname.replace(/^(www|app)\./, "");
    return `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
  } catch {
    return null;
  }
}