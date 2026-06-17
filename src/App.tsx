import { DesignSystemShowcase } from "./components/DesignSystemShowcase";
import { Header } from "./components/Header";
import { ThemeProvider } from "./components/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:border-2 focus:border-neutral-900 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold dark:focus:border-neutral-50 dark:focus:bg-neutral-900 dark:focus:text-neutral-50"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <DesignSystemShowcase />
        </main>
      </div>
    </ThemeProvider>
  );
}
