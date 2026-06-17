import { useTheme } from "./ThemeProvider";

export type BiasRating =
  | "left"
  | "lean-left"
  | "center"
  | "lean-right"
  | "right"
  | "not-rated"
  | "allsides";

const RATING_FILE_KEY: Record<BiasRating, string> = {
  left: "bias__left",
  "lean-left": "bias__leaning-left",
  center: "bias__center",
  "lean-right": "bias__leaning-right",
  right: "bias__right",
  "not-rated": "bias__not-yet-rated",
  allsides: "bias__allsides",
};

const RATING_COLORS: Record<BiasRating, string> = {
  left: "#2D65A1",
  "lean-left": "#9DC8EB",
  center: "#9766A0",
  "lean-right": "#CA9A98",
  right: "#CA2127",
  "not-rated": "#4A4A4A",
  allsides: "#9766A0",
};

const RATING_LABELS: Record<BiasRating, string> = {
  left: "Left",
  "lean-left": "Lean Left",
  center: "Center",
  "lean-right": "Lean Right",
  right: "Right",
  "not-rated": "Not yet rated",
  allsides: "AllSides",
};

function biasIconSrc(rating: BiasRating, mode: "light" | "dark") {
  return `/bias-icons/${RATING_FILE_KEY[rating]}--${mode}-mode.svg`;
}

type BiasRatingIconProps = {
  rating: BiasRating;
  variant?: "light" | "dark";
  className?: string;
};

export function BiasRatingIcon({
  rating,
  variant,
  className = "",
}: BiasRatingIconProps) {
  const { theme } = useTheme();
  const mode = variant ?? (theme === "dark" ? "dark" : "light");

  return (
    <img
      src={biasIconSrc(rating, mode)}
      alt={`Bias rating: ${RATING_LABELS[rating]}`}
      width={144}
      height={24}
      className={className}
    />
  );
}

export function BiasBadge({ rating }: { rating: BiasRating }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded px-2 py-0.5 text-xs font-medium text-white"
      style={{ backgroundColor: RATING_COLORS[rating] }}
    >
      {RATING_LABELS[rating]}
    </span>
  );
}
