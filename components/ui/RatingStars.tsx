type RatingStarsProps = {
  rating: number;
  size?: "sm" | "md";
};

export function RatingStars({ rating, size = "sm" }: RatingStarsProps) {
  const rounded = Math.round(rating * 2) / 2;
  const fullStars = Math.floor(rounded);
  const hasHalf = rounded - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  const starClassName =
    size === "sm" ? "text-xs" : "text-sm";

  return (
    <div
      className={`inline-flex items-center gap-0.5 text-[hsl(var(--accent))] ${starClassName}`}
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
      role="img"
    >
      {Array.from({ length: fullStars }).map((_, index) => (
        <span key={`full-${index}`}>★</span>
      ))}
      {hasHalf ? <span key="half">☆</span> : null}
      {Array.from({ length: emptyStars }).map((_, index) => (
        <span
          key={`empty-${index}`}
          className="text-[hsl(var(--foreground)/0.2)]"
        >
          ★
        </span>
      ))}
    </div>
  );
}

