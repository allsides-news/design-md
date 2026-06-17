import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  /** `inline` for prose links; `arrow` for standalone action links with a trailing icon */
  variant?: "inline" | "arrow";
  className?: string;
};

const linkColor =
  "text-[var(--color-link)] transition-colors duration-150 hover:text-[var(--color-link-hover)]";

export function TextLink({
  href,
  children,
  variant = "inline",
  className = "",
}: TextLinkProps) {
  if (variant === "arrow") {
    return (
      <a
        href={href}
        className={`inline-flex items-center gap-1 text-sm underline ${linkColor} ${className}`}
      >
        {children}
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.5} />
      </a>
    );
  }

  return (
    <a href={href} className={`underline ${linkColor} ${className}`}>
      {children}
    </a>
  );
}
