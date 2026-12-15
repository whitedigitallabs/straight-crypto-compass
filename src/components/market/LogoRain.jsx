// Deterministic layout so the server and the browser render the same thing.
const PIECES = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i + 0.5) * 5 + (((i * 7) % 5) - 2) * 1.1}%`,
  size: 26 + ((i * 17) % 5) * 6,
  delay: `${(((i * 3) % 7) * 0.13).toFixed(2)}s`,
  duration: `${(2.4 + ((i * 11) % 5) * 0.26).toFixed(2)}s`,
  drift: `${(((i * 13) % 7) - 3) * 9}px`,
  spin: `${(((i * 19) % 9) - 4) * 12}deg`,
}));

export default function LogoRain({ coins = [] }) {
  const images = coins.filter((coin) => coin.image).slice(0, 20).map((coin) => coin.image);
  if (images.length === 0) return null;

  return (
    <div className="logo-rain pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {PIECES.map((piece, index) => (
        <span
          key={index}
          className="logo-rain-piece absolute top-0 block"
          style={{
            left: piece.left,
            width: piece.size,
            height: piece.size,
            "--fall-delay": piece.delay,
            "--fall-duration": piece.duration,
            "--fall-drift": piece.drift,
            "--fall-spin": piece.spin,
          }}
        >
          <img
            src={images[index % images.length]}
            alt=""
            className="h-full w-full rounded-full opacity-90 shadow-[0_10px_24px_-12px_rgba(26,28,25,0.45)]"
          />
        </span>
      ))}
    </div>
  );
}