type AllSidesLogoProps = {
  /** `dark` = white logo for dark backgrounds; `light` = dark logo for light backgrounds */
  variant?: "light" | "dark";
  className?: string;
};

export function AllSidesLogo({
  variant = "dark",
  className = "",
}: AllSidesLogoProps) {
  const src =
    variant === "dark"
      ? "/AllSides-logo--dark-mode.svg"
      : "/AllSides-logo--light-mode.svg";

  return (
    <img
      src={src}
      alt="AllSides"
      className={`h-7 w-auto ${className}`}
    />
  );
}
