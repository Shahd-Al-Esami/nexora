const DEFAULT_STARS = [
  { left: 8, top: 18, size: 2, delay: 0.2, duration: 3.1, gold: false },
  { left: 16, top: 68, size: 3, delay: 1.1, duration: 4.2, gold: true },
  { left: 26, top: 28, size: 2, delay: 0.6, duration: 2.9, gold: false },
  { left: 37, top: 76, size: 2, delay: 1.8, duration: 3.8, gold: false },
  { left: 48, top: 16, size: 3, delay: 0.4, duration: 4.5, gold: true },
  { left: 58, top: 62, size: 2, delay: 1.4, duration: 3.4, gold: false },
  { left: 69, top: 24, size: 2, delay: 2.1, duration: 3.6, gold: true },
  { left: 79, top: 72, size: 3, delay: 0.9, duration: 4.1, gold: false },
  { left: 88, top: 34, size: 2, delay: 1.6, duration: 3.2, gold: true },
  { left: 93, top: 64, size: 2, delay: 0.7, duration: 3.9, gold: false },
];

export default function TwinklingStarss({
  stars = DEFAULT_STARS,
  className = "",
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {stars.map((star, i) => (
        <span
          key={star.id ?? `${star.left}-${star.top}-${i}`}
          className="card-star absolute rounded-full"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.gold ? "#f2d084" : "#ffffff",
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </span>
  );
}