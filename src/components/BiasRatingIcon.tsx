export type BiasRating =
  | "left"
  | "lean-left"
  | "center"
  | "lean-right"
  | "right";

const RATING_COLORS: Record<BiasRating, string> = {
  left: "#2D65A1",
  "lean-left": "#9DC8EB",
  center: "#9766A0",
  "lean-right": "#CA9A98",
  right: "#CA2127",
};

const RATING_LABELS: Record<BiasRating, string> = {
  left: "Left",
  "lean-left": "Lean Left",
  center: "Center",
  "lean-right": "Lean Right",
  right: "Right",
};

const POSITIONS: BiasRating[] = [
  "left",
  "lean-left",
  "center",
  "lean-right",
  "right",
];

const LETTERS = ["L", "LC", "C", "RC", "R"];

type BiasRatingIconProps = {
  rating: BiasRating;
  variant?: "light" | "dark";
  className?: string;
};

export function BiasRatingIcon({
  rating,
  variant = "light",
  className = "",
}: BiasRatingIconProps) {
  const inactiveOverlay =
    variant === "light" ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.33)";
  const textColor = variant === "light" ? "#ffffff" : "#171717";
  const activeIndex = POSITIONS.indexOf(rating);

  return (
    <svg
      width="144"
      height="24"
      viewBox="0 0 144 24"
      role="img"
      aria-label={`Bias rating: ${RATING_LABELS[rating]}`}
      className={className}
    >
      <title>{`Bias rating: ${RATING_LABELS[rating]}`}</title>
      {POSITIONS.map((pos, i) => {
        const x = i * 28.8;
        const isActive = i === activeIndex;
        return (
          <g key={pos}>
            <rect
              x={x}
              y="0"
              width="28.8"
              height="24"
              fill={isActive ? RATING_COLORS[pos] : inactiveOverlay}
            />
            <text
              x={x + 14.4}
              y="16"
              textAnchor="middle"
              fill={textColor}
              fontSize="8"
              fontWeight="600"
              fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
            >
              {LETTERS[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function BiasBadge({ rating }: { rating: BiasRating }) {
  const color = RATING_COLORS[rating];
  return (
    <span
      className="inline-flex items-center gap-2 rounded px-2 py-0.5 text-xs font-medium text-white"
      style={{ backgroundColor: color }}
    >
      {RATING_LABELS[rating]}
    </span>
  );
}
