export default function WorldDotMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {/* simplified abstract continent blob pattern made of dots — decorative only */}
      {Array.from({ length: 28 }).map((_, row) =>
        Array.from({ length: 46 }).map((_, col) => {
          const x = col * 17.5 + 5;
          const y = row * 17.5 + 5;
          // pseudo-random continent shape using sine noise so it reads as "world-ish" blobs
          const n =
            Math.sin(x * 0.045) * Math.cos(y * 0.05) +
            Math.sin((x + y) * 0.02);
          if (n > 0.18) {
            return <circle key={`${row}-${col}`} cx={x} cy={y} r="2" />;
          }
          return null;
        })
      )}
    </svg>
  );
}
