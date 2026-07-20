import { useState } from "react";
import { Star } from "lucide-react";

export default function RatingStars({ value, onChange, readonly = false, size = 24 }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="rating-stars" style={{ display: "inline-flex", gap: 2 }}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => {
        const filled = star <= (hover || value);
        return (
          <button
            key={star}
            type="button"
            className={`rating-star ${filled ? "filled" : ""} ${readonly ? "readonly" : ""}`}
            onMouseEnter={() => !readonly && setHover(star)}
            onMouseLeave={() => !readonly && setHover(0)}
            onClick={() => !readonly && onChange?.(star)}
            style={{ cursor: readonly ? "default" : "pointer" }}
            title={`${star}分`}
          >
            <Star
              size={size}
              fill={filled ? "var(--color-star)" : "none"}
              color={filled ? "var(--color-star)" : "var(--color-border)"}
              strokeWidth={filled ? 0 : 1.5}
            />
          </button>
        );
      })}
    </div>
  );
}
