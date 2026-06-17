import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { href: "#typography", label: "Typography" },
  { href: "#colors", label: "Colors" },
  { href: "#buttons", label: "Buttons" },
  { href: "#forms", label: "Forms" },
  { href: "#cards", label: "Cards" },
  { href: "#bias", label: "Bias" },
  { href: "#feedback", label: "Feedback" },
  { href: "#layout", label: "Layout" },
  { href: "#pricing", label: "Pricing" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-neutral-900 text-white">
      <div className="mx-auto flex max-w-screen-lg items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#" className="flex items-center gap-3 no-underline">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="10" height="32" fill="#2E64A0" />
            <rect x="11" width="10" height="32" fill="#96659E" />
            <rect x="22" width="10" height="32" fill="#CB2127" />
          </svg>
          <span className="text-base font-semibold tracking-tight text-white">
            AllSides
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Design system sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-300 transition-colors duration-150 hover:text-white hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded border border-neutral-600 px-3 py-1.5 text-sm font-medium transition-colors duration-150 hover:bg-neutral-800 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white"
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4" aria-hidden="true" strokeWidth={1.5} />
          ) : (
            <Sun className="h-4 w-4" aria-hidden="true" strokeWidth={1.5} />
          )}
          <span className="ml-2 hidden sm:inline">
            {theme === "light" ? "Dark" : "Light"}
          </span>
        </button>
      </div>
    </header>
  );
}
